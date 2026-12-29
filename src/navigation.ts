import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Hoe het werkt',
      href: getPermalink('/#hoe-het-werkt'),
    },
    {
      text: 'Functies',
      href: getPermalink('/#functies'),
    },
    {
      text: 'Moneybird alternatief',
      href: getPermalink('/moneybird-alternatief'),
    },
    {
      text: 'BTW-aangifte',
      href: getPermalink('/btw-aangifte-eenmanszaak'),
    },
    {
      text: 'Veelgestelde vragen',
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
        { text: 'Hoe het werkt', href: getPermalink('/#hoe-het-werkt') },
        { text: 'Functies', href: getPermalink('/#functies') },
        { text: 'Veelgestelde vragen', href: getPermalink('/#faq') },
        { text: 'Vroege toegang', href: getPermalink('/#wachtlijst') },
      ],
    },
    {
      title: 'Voor eenmanszaken',
      links: [
        { text: 'Moneybird alternatief', href: getPermalink('/moneybird-alternatief') },
        { text: 'BTW-aangifte eenmanszaak', href: getPermalink('/btw-aangifte-eenmanszaak') },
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
    © ${new Date().getFullYear()} Bob boekt · Agentic boekhouding voor Nederlandse eenmanszaken. Bob boekt is een boekhoudprogramma, geen accountant (RA/AA).
  `,
};
