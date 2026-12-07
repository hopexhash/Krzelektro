/** Taalafhankelijke inhoud ophalen: getContent(lang) */
import type { Lang } from './index';
import * as nlContent from '../config/content';
import * as enContent from '../config/en/content';
import { faq as nlFaq } from '../config/faq';
import { faq as enFaq } from '../config/en/faq';

const nlServices = nlContent.services.map((s) => ({ ...s, id: s.slug }));

export function getContent(lang: Lang) {
  const c = lang === 'en' ? enContent : nlContent;
  return {
    services: lang === 'en' ? enContent.services : nlServices,
    trustItems: c.trustItems,
    steps: c.steps,
    repairSteps: c.repairSteps,
    faq: lang === 'en' ? enFaq : nlFaq,
  };
}

import { diensten as nlDiensten } from '../config/diensten';
import { diensten as enDiensten } from '../config/en/diensten';
import { paginas as nlPaginas } from '../config/paginas';
import { paginas as enPaginas } from '../config/en/paginas';
import { artikelen as nlArtikelen } from '../config/kennisbank';
import { artikelen as enArtikelen } from '../config/en/kennisbank';
import { ARTICLE_SLUGS } from './index';

export const getDiensten = (lang: Lang) => (lang === 'en' ? enDiensten : nlDiensten);
export const getPaginas = (lang: Lang) => (lang === 'en' ? enPaginas : nlPaginas);
export const getArtikelen = (lang: Lang) => (lang === 'en' ? enArtikelen : nlArtikelen.map((a) => ({ ...a, id: a.slug })));
/** Artikel op basis van de Nederlandse slug (id), in de gevraagde taal */
export const artikelById = (id: string, lang: Lang) =>
  getArtikelen(lang).find((a) => a.slug === (lang === 'en' ? ARTICLE_SLUGS[id] : id));
