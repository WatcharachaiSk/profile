import { Languages } from './language';

/**
 * Thai and English share identical font sizes so both languages render at the
 * same visual scale. Every entry keeps its language key, so a future
 * per-language tweak stays a one-line change.
 */
const sameSize = (value: string) => ({ en: value, th: value });

const sizes = {
  label: sameSize('text-[11px]'),
  title: sameSize('text-[clamp(36px,4vw,56px)]'),
  expTitle: sameSize('text-2xl'),
  expCompany: sameSize('text-[15px]'),
  expDesc: sameSize('text-[14px]'),
  expBullet: sameSize('text-[13px]'),
  techTag: sameSize('text-[10px]'),
  navLink: sameSize('text-[17px]'),
  cardTitle: sameSize('text-[26px]'),
  cardDesc: sameSize('text-[13px]'),
  badge: sameSize('text-[10px]'),
};

const pick = (value: { en: string; th: string }, lang: string) => value[lang === Languages.TH ? 'th' : 'en'];

export const fontConfig = {
  getLabel: (lang: string) => pick(sizes.label, lang),
  getTitle: (lang: string) => pick(sizes.title, lang),
  getExpTitle: (lang: string) => pick(sizes.expTitle, lang),
  getExpCompany: (lang: string) => pick(sizes.expCompany, lang),
  getExpDesc: (lang: string) => pick(sizes.expDesc, lang),
  getExpBullet: (lang: string) => pick(sizes.expBullet, lang),
  getTechTag: (lang: string) => pick(sizes.techTag, lang),
  getNavLink: (lang: string) => pick(sizes.navLink, lang),
  getCardTitle: (lang: string) => pick(sizes.cardTitle, lang),
  getCardDesc: (lang: string) => pick(sizes.cardDesc, lang),
  getBadge: (lang: string) => pick(sizes.badge, lang),
};
