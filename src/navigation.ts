import { getPermalink, trimSlash } from './utils/permalinks';
import { BOB_MARK_HTML } from './utils/bobMark';

export type SiteLang = 'nl' | 'en';

export const ROUTE_PAIRS: Array<[string, string]> = [
  ['/', '/en'],
  ['/moneybird-alternatief', '/en/moneybird-alternative'],
  ['/overstappen-van-moneybird', '/en/switch-from-moneybird'],
  ['/btw-aangifte-eenmanszaak', '/en/dutch-vat-return'],
  ['/btw-calculator-eenmanszaak', '/en/dutch-vat-calculator'],
  ['/privacy', '/en/privacy'],
  ['/voorwaarden', '/en/terms'],
];

const EXTRA_ALTERNATES: Record<string, Record<SiteLang, string>> = {
  '/en/dutch-bookkeeping-in-english': {
    nl: '/',
    en: '/en/dutch-bookkeeping-in-english',
  },
};

const normalizePath = (pathname: string): string => {
  const trimmed = trimSlash(pathname);
  return trimmed ? `/${trimmed}` : '/';
};

export function getAlternatePath(pathname: string, targetLang: SiteLang): string {
  const current = normalizePath(pathname);
  if (current in EXTRA_ALTERNATES) {
    return getPermalink(EXTRA_ALTERNATES[current][targetLang]);
  }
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
          text: `How ${BOB_MARK_HTML} works`,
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
        text: `Hoe ${BOB_MARK_HTML} werkt`,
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
            { text: `How ${BOB_MARK_HTML} works`, href: getPermalink('/en#how-it-works') },
            { text: 'Comparison', href: getPermalink('/en#comparison') },
            { text: 'FAQ', href: getPermalink('/en#faq') },
            { text: 'Early access', href: getPermalink('/en#waitlist') },
          ],
        },
        {
          title: 'For sole proprietors',
          links: [
            { text: 'Moneybird alternative', href: getPermalink('/en/moneybird-alternative') },
            { text: 'Switch from Moneybird', href: getPermalink('/en/switch-from-moneybird') },
            { text: 'Dutch bookkeeping in English', href: getPermalink('/en/dutch-bookkeeping-in-english') },
            { text: 'Dutch VAT return (1a–5g)', href: getPermalink('/en/dutch-vat-return') },
            { text: 'Dutch VAT & asset calculator', href: getPermalink('/en/dutch-vat-calculator') },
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
        © ${year} ${BOB_MARK_HTML} · Agentic AI bookkeeping for Dutch sole proprietors (eenmanszaken). ${BOB_MARK_HTML} is bookkeeping software, not a chartered accountant (RA/AA).
      `,
    };
  }

  return {
    links: [
      {
        title: 'Product',
        links: [
          { text: `Hoe ${BOB_MARK_HTML} werkt`, href: getPermalink('/#hoe-het-werkt') },
          { text: 'Vergelijking', href: getPermalink('/#vergelijking') },
          { text: 'FAQ', href: getPermalink('/#faq') },
          { text: 'Vroege toegang', href: getPermalink('/#wachtlijst') },
        ],
      },
      {
        title: 'Voor eenmanszaken',
        links: [
          { text: 'Moneybird alternatief', href: getPermalink('/moneybird-alternatief') },
          { text: 'Overstappen van Moneybird', href: getPermalink('/overstappen-van-moneybird') },
          { text: 'Btw-aangifte eenmanszaak', href: getPermalink('/btw-aangifte-eenmanszaak') },
          { text: 'Btw- & afschrijvingscalculator', href: getPermalink('/btw-calculator-eenmanszaak') },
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
      © ${year} ${BOB_MARK_HTML} · Agentic AI-boekhouder voor Nederlandse eenmanszaken. ${BOB_MARK_HTML} is een boekhoudprogramma, geen accountant (RA/AA).
    `,
  };
}

export const headerData = getHeaderData('nl');
export const footerData = getFooterData('nl');
