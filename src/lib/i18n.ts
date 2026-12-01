export type Lang = 'es' | 'en';

export type PageKey =
  | 'home'
  | 'ingles'
  | 'empresas'
  | 'espanol'
  | 'recursos'
  | 'contacto'
  | 'privacidad'
  | 'cookies'
  | 'terminos';

export const ROUTES: Record<PageKey, { es: string; en: string }> = {
  home: { es: '/', en: '/en/' },
  ingles: { es: '/ingles/', en: '/en/english/' },
  empresas: { es: '/empresas/', en: '/en/companies/' },
  espanol: { es: '/espanol-extranjeros/', en: '/en/spanish-for-foreigners/' },
  recursos: { es: '/recursos/', en: '/en/resources/' },
  contacto: { es: '/contacto/', en: '/en/contact/' },
  privacidad: { es: '/privacidad/', en: '/privacidad/' },
  cookies: { es: '/cookies/', en: '/cookies/' },
  terminos: { es: '/terminos/', en: '/terminos/' },
};

export function routeFor(key: PageKey, lang: Lang): string {
  return ROUTES[key][lang];
}

export function t(lang: Lang, es: string, en: string): string {
  return lang === 'en' ? en : es;
}
