// ⚙️ CONFIGURACIÓN GENERAL — cambia aquí el nombre, dominio y AdSense
export const SITE = {
  name: 'Zona Leonida',
  tagline: 'Noticias, guías y trucos de GTA 6 en español',
  url: 'https://zonaleonida.com', // ← tu dominio definitivo (también en astro.config.mjs)
  lang: 'es',
  locale: 'es_LA',
  author: 'Redacción Zona Leonida',
  email: 'contacto@zonaleonida.com',
  // Datos legales del titular (aviso legal y privacidad)
  ownerName: 'Marcos Fernández León',
  ownerNif: '48158108H', // si lo dejas vacío, no se muestra
  // Fecha de lanzamiento usada por la cuenta atrás (hora peninsular)
  launchDate: '2026-11-19T00:00:00+01:00',
  // AdSense: pega tu ID de editor cuando te aprueben (ej. 'ca-pub-1234567890123456').
  // Mientras esté vacío, no se carga ningún anuncio.
  adsenseClient: 'ca-pub-2093028838178784',
  // Contador de visitas GoatCounter (gratis, sin cookies). Es el nombre de tu cuenta en goatcounter.com.
  // Déjalo vacío para desactivarlo.
  goatcounterCode: 'zonaleonida',
  // Redes sociales
  social: { x: 'ZonaLeonida', telegram: 'zonaleonida', instagram: 'zonaleonidavi', tiktok: '' },
  // Afiliados: pega tu ID de Amazon Afiliados (termina en -21). Mientras esté vacío no se muestran enlaces.
  amazonTag: 'zonaleonida-21',
  // Amazon México (programa de afiliados aparte, amazon.com.mx). Mientras esté vacío, las páginas con tienda: mx no muestran enlaces.
  amazonTagMx: '',
};

// Perfiles de la marca en redes, para el marcado «sameAs»: así Google y los buscadores con IA saben que la web
// y estas cuentas son la misma marca. Se rellena solo con lo que haya en SITE.social.
const _s = SITE.social as Record<string, string | undefined>;
export const SAME_AS: string[] = [
  _s.x && `https://x.com/${_s.x}`,
  _s.instagram && `https://www.instagram.com/${_s.instagram}/`,
  _s.tiktok && `https://www.tiktok.com/@${_s.tiktok}`,
  _s.youtube && `https://www.youtube.com/@${_s.youtube}`,
  _s.telegram && `https://t.me/${_s.telegram}`,
  _s.facebook && `https://www.facebook.com/${_s.facebook}`,
].filter(Boolean) as string[];
export const ORG_ID = `${SITE.url}/#organizacion`;


export const CATEGORIES = {
  noticias: { label: 'Noticias', desc: 'Últimas noticias de GTA 6: fechas, tráilers, filtraciones confirmadas y anuncios oficiales.' },
  guias: { label: 'Guías', desc: 'Guías completas de GTA 6: misiones, coleccionables, mapa, personajes y mucho más.' },
  trucos: { label: 'Trucos', desc: 'Los 61 trucos de GTA 6 para PS5 y Xbox Series: cómo se desbloquean al acabar la historia, sus códigos y los glitches de dinero.' },
  descubrimientos: { label: 'Descubrimientos', desc: 'Secretos, easter eggs, detalles ocultos y lugares reales de Florida descubiertos en GTA 6.' },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
