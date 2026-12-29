# bobboekt.nl

Landing page & wachtlijst voor **Bob boekt** — agentic boekhouding voor Nederlandse eenmanszaken (ZZP). Gebaseerd op [AstroWind](https://github.com/arthelokyo/astrowind) (MIT), aangepast naar een matte zwart / lichtgrijs kleurenpalet.

## Lokaal draaien

```bash
npm ci
npm run dev
```

Build & controles:

```bash
npm run build
npm run check
```

## Deployen op Cloudflare Pages + D1 (wachtlijst)

1. **Cloudflare Pages project aanmaken**
   - Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → `attorneydev/bobboekt-site`.
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node versie (env var): `NODE_VERSION=22`

2. **D1-database koppelen voor de wachtlijst (`/api/waitlist`)**
   - Cloudflare Dashboard → **Storage & Databases** → **D1 SQL Database** → **Create** (bijv. `bobboekt-waitlist`).
   - Voer de migratie uit via Console (of `wrangler d1 execute`) uit `migrations/0001_waitlist.sql` _(de functie maakt de tabel ook automatisch aan bij de eerste inschrijving)_.
   - Ga in het Pages-project naar **Settings → Bindings → Add → D1 database**:
     - Variable name: `WAITLIST_DB`
     - D1 database: `bobboekt-waitlist`
   - Herdeploy 1x zodat de binding actief wordt.

3. **Custom domain (`bobboekt.nl`)**
   - Zorg dat `bobboekt.nl` op Cloudflare DNS staat (Namecheap nameservers → Cloudflare).
   - Pages → **Custom domains** → voeg `bobboekt.nl` (en eventueel `www.bobboekt.nl`) toe.

4. **Google Search Console (GSC)**
   - Voeg `bobboekt.nl` toe als **Domain property** in GSC en verifieer automatisch via Cloudflare DNS (TXT-record).
   - _(Alternatief: vul `site.googleSiteVerificationId` in `src/config.yaml` in.)_
   - Dien de sitemap in: `https://bobboekt.nl/sitemap-index.xml`

## Inschrijvingen bekijken (D1)

In Cloudflare Dashboard → D1 → `bobboekt-waitlist` → Console:

```sql
SELECT email, current_tool, source_page, utm_source, country, created_at
FROM waitlist
ORDER BY created_at DESC;
```
