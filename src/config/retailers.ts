export type RetailerId = 'amazon' | 'audible' | 'kindle' | 'bn' | 'kobo'

export interface RetailerLink {
  id: RetailerId
  name: string
  cta: string
  url: string
}

const urls: Record<RetailerId, string> = {
  amazon: (import.meta.env?.VITE_AMAZON_URL as string | undefined)?.trim() || '',
  audible: (import.meta.env?.VITE_AUDIBLE_URL as string | undefined)?.trim() || '',
  kindle: (import.meta.env?.VITE_KINDLE_URL as string | undefined)?.trim() || '',
  bn: (import.meta.env?.VITE_BN_URL as string | undefined)?.trim() || '',
  kobo: (import.meta.env?.VITE_KOBO_URL as string | undefined)?.trim() || '',
}

const english: Omit<RetailerLink, 'url'>[] = [
  {
    id: 'amazon',
    name: 'Amazon',
    cta: 'View listing',
  },
  {
    id: 'audible',
    name: 'Audible',
    cta: 'View listing',
  },
  {
    id: 'kindle',
    name: 'Amazon Kindle',
    cta: 'View listing',
  },
  {
    id: 'bn',
    name: 'Barnes & Noble',
    cta: 'View listing',
  },
]

const spanish: Omit<RetailerLink, 'url'>[] = [
  {
    id: 'amazon',
    name: 'Amazon',
    cta: 'Ver publicación',
  },
  {
    id: 'audible',
    name: 'Audible',
    cta: 'Ver publicación',
  },
  {
    id: 'kindle',
    name: 'Amazon Kindle',
    cta: 'Ver publicación',
  },
  {
    id: 'bn',
    name: 'Barnes & Noble',
    cta: 'Ver publicación',
  },
]

export function getRetailers(lang: 'en' | 'es'): RetailerLink[] {
  const catalog = lang === 'es' ? spanish : english
  return catalog.map((retailer) => ({
    ...retailer,
    cta: retailer.cta.trim(),
    url: urls[retailer.id],
  }))
}
