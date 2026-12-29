import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Hoe Bob werkt',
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

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Hoe Bob werkt', href: getPermalink('/#hoe-het-werkt') },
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
    © ${new Date().getFullYear()} Bob boekt · Agentic AI-boekhouder voor Nederlandse eenmanszaken. Bob is een boekhoudprogramma, geen accountant (RA/AA).
  `,
};
