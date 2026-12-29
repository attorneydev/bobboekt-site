import { getPermalink, trimSlash } from './utils/permalinks';

export type SiteLang = 'nl' | 'en';

export const ROUTE_PAIRS: Array<[string, string]> = [
  ['/', '/en'],
  ['/moneybird-alternatief', '/en/moneybird-alternative'],
  ['/btw-aangifte-eenmanszaak', '/en/dutch-vat-return'],
  ['/privacy', '/en/privacy'],
  ['/voorwaarden', '/en/terms'],
];

const normalizePath = (pathname: string): string => {
  const trimmed = trimSlash(pathname);
  return trimmed ? `/${trimmed}` : '/';
};

export function getAlternatePath(pathname: string, targetLang: SiteLang): string {
  const current = normalizePath(pathname);
  for (const [nlPath, enPath] of ROUTE_PAIRS) {
    if (current === nlPath || current === enPath) {
      return getPermalink(targetLang === 'en' ? enPath : nlPath);
    }
  }
  return getPermalink(targetLang === 'en' ? '/en' : '/');
}

export function getHeaderData(lang: SiteLang) {
  if (lang === 'en') {
    return {
      links: [
        {
          text: 'How <span class="font-brand">bob</span> works',
          href: getPermalink('/en#how-it-works'),
        },
        {
          text: 'Comparison',
          href: getPermalink('/en#comparison'),
        },
        {
          text: 'Dutch VAT',
          href: getPermalink('/en/dutch-vat-return'),
        },
        {
          text: 'FAQ',
          href: getPermalink('/en#faq'),
        },
      ],
      actions: [
        {
          variant: 'primary' as const,
          text: 'Join waitlist',
          href: getPermalink('/en#waitlist'),
        },
      ],
    };
  }

  return {
    links: [
      {
        text: 'Hoe <span class="font-brand">bob</span> werkt',
        href: getPermalink('/#hoe-het-werkt'),
      },
      {
        text: 'Vergelijking',
        href: getPermalink('/#vergelijking'),
      },
      {
        text: 'Btw-aangifte',
        href: getPermalink('/btw-aangifte-eenmanszaak'),
      },
      {
        text: 'FAQ',
        href: getPermalink('/#faq'),
      },
    ],
    actions: [
      {
        variant: 'primary' as const,
        text: 'Wachtlijst',
        href: getPermalink('/#wachtlijst'),
      },
    ],
  };
}

export function getFooterData(lang: SiteLang) {
  const year = new Date().getFullYear();

  if (lang === 'en') {
    return {
      links: [
        {
          title: 'Product',
          links: [
            { text: 'How <span class="font-brand">bob</span> works', href: getPermalink('/en#how-it-works') },
            { text: 'Comparison', href: getPermalink('/en#comparison') },
            { text: 'FAQ', href: getPermalink('/en#faq') },
            { text: 'Early access', href: getPermalink('/en#waitlist') },
          ],
        },
        {
          title: 'For sole proprietors',
          links: [
            { text: 'Moneybird alternative', href: getPermalink('/en/moneybird-alternative') },
            { text: 'Dutch VAT return', href: getPermalink('/en/dutch-vat-return') },
          ],
        },
        {
          title: 'Legal',
          links: [
            { text: 'Privacy policy', href: getPermalink('/en/privacy') },
            { text: 'Terms', href: getPermalink('/en/terms') },
          ],
        },
      ],
      secondaryLinks: [
        { text: 'Privacy policy', href: getPermalink('/en/privacy') },
        { text: 'Terms', href: getPermalink('/en/terms') },
      ],
      socialLinks: [],
      footNote: `
        © ${year} <span class="font-brand">bob</span> · Agentic AI bookkeeping for Dutch sole proprietors (eenmanszaken). <span class="font-brand">bob</span> is bookkeeping software, not a chartered accountant (RA/AA).
      `,
    };
  }

  return {
    links: [
      {
        title: 'Product',
        links: [
          { text: 'Hoe <span class="font-brand">bob</span> werkt', href: getPermalink('/#hoe-het-werkt') },
          { text: 'Vergelijking', href: getPermalink('/#vergelijking') },
          { text: 'FAQ', href: getPermalink('/#faq') },
          { text: 'Vroege toegang', href: getPermalink('/#wachtlijst') },
        ],
      },
      {
        title: 'Voor eenmanszaken',
        links: [
          { text: 'Moneybird alternatief', href: getPermalink('/moneybird-alternatief') },
          { text: 'Btw-aangifte eenmanszaak', href: getPermalink('/btw-aangifte-eenmanszaak') },
        ],
      },
      {
        title: 'Juridisch',
        links: [
          { text: 'Privacyverklaring', href: getPermalink('/privacy') },
          { text: 'Voorwaarden', href: getPermalink('/voorwaarden') },
        ],
      },
    ],
    secondaryLinks: [
      { text: 'Privacyverklaring', href: getPermalink('/privacy') },
      { text: 'Voorwaarden', href: getPermalink('/voorwaarden') },
    ],
    socialLinks: [],
    footNote: `
      © ${year} <span class="font-brand">bob</span> · Agentic AI-boekhouder voor Nederlandse eenmanszaken. <span class="font-brand">bob</span> is een boekhoudprogramma, geen accountant (RA/AA).
    `,
  };
}

export const headerData = getHeaderData('nl');
export const footerData = getFooterData('nl');
