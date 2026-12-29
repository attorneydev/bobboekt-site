interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean; error?: string }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
  exec(query: string): Promise<unknown>;
}

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  WAITLIST_DB?: D1Database;
  WAITLIST_KV?: KVNamespace;
  MAX_DAILY_SIGNUPS?: string;
  MAX_TOTAL_SIGNUPS?: string;
}

interface PagesContext {
  request: Request & { cf?: { country?: string } };
  env: Env;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 4096;
const DEFAULT_MAX_DAILY_SIGNUPS = 500;
const DEFAULT_MAX_TOTAL_SIGNUPS = 10000;

const ALLOWED_TOOLS = new Set([
  'Moneybird',
  'e-Boekhouden',
  'Jortt',
  'Excel / spreadsheets',
  'Boekhouder',
  'Nog niets (net gestart)',
  'Anders',
]);

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  try {
    const url = new URL(origin);
    const host = url.hostname.toLowerCase();
    return (
      host === 'bobboekt.nl' ||
      host === 'www.bobboekt.nl' ||
      host === 'bobboekt-site.pages.dev' ||
      host.endsWith('.bobboekt-site.pages.dev') ||
      host === 'localhost' ||
      host === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

function parseLimit(raw: string | undefined, fallback: number): number {
  const n = raw ? Number.parseInt(raw, 10) : Number.NaN;
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function json(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function cleanText(value: unknown, maxLen: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLen);
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  if (!isAllowedOrigin(context.request.headers.get('origin'))) {
    return json({ ok: false, error: 'Ongeldige herkomst.' }, 403);
  }

  const contentLength = Number.parseInt(context.request.headers.get('content-length') ?? '0', 10);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Verzoek is te groot.' }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const rawText = await context.request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return json({ ok: false, error: 'Verzoek is te groot.' }, 413);
    }
    body = JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'Ongeldig verzoek.' }, 400);
  }

  // Honeypot trap: silently accept bot submissions without writing to storage.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return json({ ok: true });
  }

  const rawEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!rawEmail || rawEmail.length > 254 || !EMAIL_RE.test(rawEmail)) {
    return json({ ok: false, error: 'Vul een geldig e-mailadres in.' }, 400);
  }

  const rawTool = cleanText(body.current_tool, 64);
  const currentTool = rawTool && ALLOWED_TOOLS.has(rawTool) ? rawTool : null;
  const sourcePage = cleanText(body.source_page, 128) ?? '/';
  const utmSource = cleanText(body.utm_source, 64);
  const utmMedium = cleanText(body.utm_medium, 64);
  const utmCampaign = cleanText(body.utm_campaign, 128);
  const referrer = cleanText(body.referrer, 256);
  const country = cleanText(context.request.cf?.country, 8);

  if (context.env.WAITLIST_DB) {
    const maxDaily = parseLimit(context.env.MAX_DAILY_SIGNUPS, DEFAULT_MAX_DAILY_SIGNUPS);
    const maxTotal = parseLimit(context.env.MAX_TOTAL_SIGNUPS, DEFAULT_MAX_TOTAL_SIGNUPS);

    try {
      // Cost & quota guard: enforce daily write cap and total storage ceiling before INSERT.
      const todayRow = await context.env.WAITLIST_DB.prepare(
        "SELECT COUNT(*) AS cnt FROM waitlist WHERE created_at >= strftime('%Y-%m-%dT00:00:00.000Z', 'now')"
      ).first<{ cnt: number }>();

      if ((todayRow?.cnt ?? 0) >= maxDaily) {
        return json({ ok: false, error: 'Het is vandaag erg druk. Probeer het morgen opnieuw.' }, 429);
      }

      const totalRow = await context.env.WAITLIST_DB.prepare('SELECT MAX(id) AS max_id FROM waitlist').first<{
        max_id: number | null;
      }>();

      if ((totalRow?.max_id ?? 0) >= maxTotal) {
        return json({ ok: false, error: 'De wachtlijst zit tijdelijk vol. Probeer het later opnieuw.' }, 429);
      }

      await context.env.WAITLIST_DB.prepare(
        `INSERT INTO waitlist (email, current_tool, source_page, utm_source, utm_medium, utm_campaign, referrer, country)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(rawEmail, currentTool, sourcePage, utmSource, utmMedium, utmCampaign, referrer, country)
        .run();

      return json({ ok: true, alreadyRegistered: false }, 201);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (message.includes('UNIQUE constraint failed')) {
        return json({ ok: true, alreadyRegistered: true }, 200);
      }
      return json({ ok: false, error: 'Opslaan is mislukt. Probeer het later opnieuw.' }, 500);
    }
  }

  if (context.env.WAITLIST_KV) {
    const key = `waitlist:${rawEmail}`;
    const existing = await context.env.WAITLIST_KV.get(key);
    if (existing) {
      return json({ ok: true, alreadyRegistered: true }, 200);
    }
    await context.env.WAITLIST_KV.put(
      key,
      JSON.stringify({
        email: rawEmail,
        current_tool: currentTool,
        source_page: sourcePage,
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        referrer,
        country,
        created_at: new Date().toISOString(),
      })
    );
    return json({ ok: true, alreadyRegistered: false }, 201);
  }

  return json(
    {
      ok: false,
      error: 'Wachtlijst-opslag is nog niet gekoppeld. Bind een Cloudflare D1-database als WAITLIST_DB.',
    },
    503
  );
}
