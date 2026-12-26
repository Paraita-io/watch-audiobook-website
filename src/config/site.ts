const appStoreURL = import.meta.env.PUBLIC_APP_STORE_URL?.trim();

export const site = {
  name: 'StrideBooks',
  url: 'https://stridebooks.paraita.io',
  publisher: 'Paraita.io',
  email: 'paraita@paraita.io',
  address: 'BP 111844, 98709 Mahina, Tahiti, French Polynesia',
  price: '€1.99',
  appStoreURL: appStoreURL || 'https://apps.apple.com/search?term=StrideBooks',
  appIsReleased: Boolean(appStoreURL),
} as const;

export type Locale = 'en' | 'fr';
export type PageID = 'home' | 'privacy' | 'data-use' | 'privacy-choices' | 'terms' | 'support';

const routes: Record<Locale, Record<PageID, string>> = {
  en: {
    home: '/',
    privacy: '/privacy/',
    'data-use': '/data-use/',
    'privacy-choices': '/privacy-choices/',
    terms: '/terms/',
    support: '/support/',
  },
  fr: {
    home: '/fr/',
    privacy: '/fr/confidentialite/',
    'data-use': '/fr/utilisation-des-donnees/',
    'privacy-choices': '/fr/choix-de-confidentialite/',
    terms: '/fr/conditions/',
    support: '/fr/assistance/',
  },
};

export const routeFor = (id: PageID, locale: Locale): string => routes[locale][id];
export const pageIDs: PageID[] = ['privacy', 'data-use', 'privacy-choices', 'terms', 'support'];
