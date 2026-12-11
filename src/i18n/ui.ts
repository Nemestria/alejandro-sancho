// Showcase copy in ES / EN / CA (user decision 2026-12-10, lámina 15 q5).
// DRAFT: every line is Claude's wording from facts in vertigo-stuff (perfil, proyectos).
// The user rewrites it in his own voice; keep facts, never add invented figures.

export const LANGS = ['es', 'en', 'ca'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

/** Home URL for a language (es lives at the root). */
export const homeHref = (l: Lang) => (l === DEFAULT_LANG ? '/' : `/${l}/`);
/** Case-study URL. Cases are written in Spanish first; EN/CA reuse the same page for now. */
export const caseHref = (slug: string) => `/trabajo/${slug}/`;

type T = Record<Lang, string>;

export const ui = {
  metaTitle: { es: 'VERTIGO · Creativo digital', en: 'VERTIGO · Digital creative', ca: 'VERTIGO · Creatiu digital' },
  metaDesc: {
    es: 'Portfolio de Vértigo (Alejandro Sancho): 3D, web y diseño, y cómo lo hago.',
    en: 'Vértigo (Alejandro Sancho) portfolio: 3D, web and design, and how I make them.',
    ca: 'Portfolio de Vértigo (Alejandro Sancho): 3D, web i disseny, i com ho faig.',
  },
  menu: { es: 'Menú', en: 'Menu', ca: 'Menú' },
  close: { es: 'Cerrar', en: 'Close', ca: 'Tanca' },
  skip: { es: 'Saltar al contenido', en: 'Skip to content', ca: 'Salta al contingut' },
  loading: { es: 'Cargando', en: 'Loading', ca: 'Carregant' },
  nav: {
    trabajo: { es: 'Trabajo', en: 'Work', ca: 'Treball' },
    workflow: { es: 'Workflow', en: 'Workflow', ca: 'Workflow' },
    perspectivas: { es: 'Perspectivas', en: 'Perspectives', ca: 'Perspectives' },
    contacto: { es: 'Contacto', en: 'Contact', ca: 'Contacte' },
  },
  hero: {
    // One role per channel: the web uses the umbrella role "Creativo Digital".
    role: { es: 'Creativo digital · Barcelona', en: 'Digital creative · Barcelona', ca: 'Creatiu digital · Barcelona' },
    h1a: { es: 'Mundos', en: 'Worlds,', ca: 'Mons' },
    h1b: { es: 'con sistema.', en: 'with a system.', ca: 'amb sistema.' },
    lead: {
      es: 'Diseño sistemas visuales y los llevo a 3D y a la web. Aquí está el trabajo y, sobre todo, cómo lo hago.',
      en: 'I design visual systems and take them into 3D and the web. Here is the work and, above all, how I make it.',
      ca: 'Dissenyo sistemes visuals i els porto al 3D i al web. Aquí hi ha la feina i, sobretot, com la faig.',
    },
    scroll: { es: 'Scroll', en: 'Scroll', ca: 'Scroll' },
  },
  work: {
    kicker: { es: '02 · Trabajo', en: '02 · Work', ca: '02 · Treball' },
    title: { es: 'Trabajo seleccionado', en: 'Selected work', ca: 'Treball seleccionat' },
    all: { es: 'Todo', en: 'All', ca: 'Tot' },
    soon: { es: 'Captura en preparación', en: 'Capture in progress', ca: 'Captura en preparació' },
    more: { es: 'Detalles de', en: 'Details of', ca: 'Detalls de' },
    open: { es: 'Ver el caso', en: 'See the case', ca: 'Veure el cas' },
    back: { es: 'Volver', en: 'Back', ca: 'Tornar' },
  },
  workflow: {
    kicker: { es: '03 · Cómo trabajo', en: '03 · How I work', ca: '03 · Com treballo' },
    title: { es: 'El proceso es el trabajo', en: 'The process is the work', ca: 'El procés és la feina' },
    ai: {
      es: 'La dirección creativa y los sistemas son míos; la implementación, con IA dirigida.',
      en: 'Creative direction and systems are mine; implementation is done with directed AI.',
      ca: 'La direcció creativa i els sistemes són meus; la implementació, amb IA dirigida.',
    },
  },
  skills: {
    kicker: { es: '04 · Herramientas', en: '04 · Tools', ca: '04 · Eines' },
    title: { es: 'Con qué trabajo', en: 'What I work with', ca: 'Amb què treballo' },
  },
  timeline: {
    kicker: { es: '05 · Trayectoria', en: '05 · Path', ca: '05 · Trajectòria' },
    title: { es: 'De dónde vengo', en: 'Where I come from', ca: "D'on vinc" },
  },
  persp: {
    kicker: { es: '06 · Perspectivas', en: '06 · Perspectives', ca: '06 · Perspectives' },
    title: { es: 'Otras formas de mirar', en: 'Other ways of looking', ca: 'Altres maneres de mirar' },
    lead: {
      es: 'Webs únicas, cada una con su propia lógica. Mejor en ordenador: ratón, clic y WASD.',
      en: 'One-off websites, each with its own logic. Best on a computer: mouse, click and WASD.',
      ca: 'Webs úniques, cadascuna amb la seva lògica. Millor a l’ordinador: ratolí, clic i WASD.',
    },
    desktop: { es: 'Mejor en ordenador', en: 'Best on a computer', ca: 'Millor a l’ordinador' },
    enter: { es: 'Entrar', en: 'Enter', ca: 'Entrar' },
    soon: { es: 'Próximamente', en: 'Coming soon', ca: 'Properament' },
    video: { es: 'Vídeo en preparación', en: 'Video in progress', ca: 'Vídeo en preparació' },
  },
  contact: {
    kicker: { es: '07 · Contacto', en: '07 · Contact', ca: '07 · Contacte' },
    title: { es: '¿Hablamos?', en: 'Shall we talk?', ca: 'En parlem?' },
  },
  notFound: {
    kicker: { es: 'Error 404', en: 'Error 404', ca: 'Error 404' },
    title: { es: 'Aquí no hay suelo.', en: 'No floor here.', ca: 'Aquí no hi ha terra.' },
    lead: { es: 'Esta página no existe o se ha movido.', en: 'This page does not exist or has moved.', ca: 'Aquesta pàgina no existeix o s’ha mogut.' },
    back: { es: 'Volver al inicio', en: 'Back to home', ca: 'Torna a l’inici' },
  },
  footer: {
    draft: { es: 'Web en construcción', en: 'Website under construction', ca: 'Web en construcció' },
  },
} as const;

export const workflows: { id: string; title: T; steps: T[] }[] = [
  {
    id: 'web',
    title: { es: 'Web y sistemas', en: 'Web and systems', ca: 'Web i sistemes' },
    steps: [
      { es: 'Referencias medidas', en: 'Measured references', ca: 'Referències mesurades' },
      { es: 'Tokens + Figma', en: 'Tokens + Figma', ca: 'Tokens + Figma' },
      { es: 'Componentes', en: 'Components', ca: 'Components' },
      { es: 'Código con IA dirigida', en: 'Code with directed AI', ca: 'Codi amb IA dirigida' },
      { es: 'Revisión a 390 / 768 / 1280', en: 'Review at 390 / 768 / 1280', ca: 'Revisió a 390 / 768 / 1280' },
    ],
  },
  {
    id: '3d',
    title: { es: '3D de props y entornos', en: 'Props and environments', ca: '3D de props i entorns' },
    steps: [
      { es: 'Blockout', en: 'Blockout', ca: 'Blockout' },
      { es: 'Low poly', en: 'Low poly', ca: 'Low poly' },
      { es: 'High poly en ZBrush', en: 'High poly in ZBrush', ca: 'High poly a ZBrush' },
      { es: 'Retopo', en: 'Retopo', ca: 'Retopo' },
      { es: 'Substance', en: 'Substance', ca: 'Substance' },
      { es: 'UE 5.6 / Marmoset', en: 'UE 5.6 / Marmoset', ca: 'UE 5.6 / Marmoset' },
    ],
  },
];

export const skills: { area: T; items: string[] }[] = [
  { area: { es: '3D', en: '3D', ca: '3D' }, items: ['Blender', '3ds Max', 'ZBrush', 'Substance Painter', 'Substance Designer', 'Unreal Engine 5.6', 'Unity 6', 'Marmoset Toolbag'] },
  { area: { es: 'Web', en: 'Web', ca: 'Web' }, items: ['Astro', 'React + R3F', 'Three.js / GLSL', 'Vue 3', 'Tailwind', 'Cloudflare Workers', 'Supabase'] },
  { area: { es: 'Diseño', en: 'Design', ca: 'Disseny' }, items: ['Photoshop', 'Illustrator', 'InDesign', 'After Effects', 'Premiere', 'Figma', 'Design tokens'] },
];

// Lámina 15 q4 = A: education + eXplorins + Hortícola; earlier jobs grouped in one line.
export const timeline: { when: string; what: T; where: string; key?: boolean }[] = [
  { when: '2016–2021', what: { es: 'Comunicació i Indústries Culturals', en: 'Communication and Cultural Industries', ca: 'Comunicació i Indústries Culturals' }, where: 'UB' },
  { when: '2017–2023', what: { es: 'Atención al cliente, comunicación y WordPress', en: 'Customer care, communications and WordPress', ca: 'Atenció al client, comunicació i WordPress' }, where: 'Holaluz · Alzueta Gallery · Ticketmaster' },
  { when: '2021–2023', what: { es: 'Animación 3D, Juegos y Entornos Interactivos', en: '3D Animation, Games and Interactive Environments', ca: 'Animació 3D, Jocs i Entorns Interactius' }, where: 'iFP' },
  { when: '2022–2023', what: { es: 'Artista 3D y AR', en: '3D and AR artist', ca: 'Artista 3D i AR' }, where: 'eXplorins' },
  { when: '2024–2025', what: { es: 'Máster Prop & Environment Art', en: 'Prop & Environment Art master', ca: 'Màster Prop & Environment Art' }, where: 'Virtual Architects', key: true },
  { when: '2025 →', what: { es: 'Diseño gráfico y desarrollo web', en: 'Graphic design and web development', ca: 'Disseny gràfic i desenvolupament web' }, where: 'Hortícola de Pedralbes' },
  { when: '2026 →', what: { es: 'Máster en Diseño y Programación de Videojuegos', en: 'Game Design and Programming master', ca: 'Màster en Disseny i Programació de Videojocs' }, where: 'UOC' },
];

/** Perspectivas: one-off sites. `object` = the user's 3D model that will be the door (blockouts until modelled). */
export const perspectivas: { id: string; name: string; object: T; href?: string; external?: boolean; desc: T }[] = [
  {
    id: 'crt-room',
    name: 'CRT Room',
    object: { es: 'Ordenador', en: 'Computer', ca: 'Ordinador' },
    href: '/perspectivas/crt-room/',
    desc: {
      es: 'Una habitación 3D: clic en el ordenador, la cámara vuela a la pantalla y en el arcade te mueves con WASD.',
      en: 'A 3D room: click the computer, the camera flies into the screen, and in the arcade you move with WASD.',
      ca: 'Una habitació 3D: clic a l’ordinador, la càmera vola a la pantalla i a l’arcade et mous amb WASD.',
    },
  },
  {
    id: 'y2k-os',
    name: 'Y2K OS',
    object: { es: 'Consola', en: 'Console', ca: 'Consola' },
    href: 'https://portfolio-ashen-sigma-63gx2gi92g.vercel.app',
    external: true,
    desc: {
      es: 'Un portfolio con forma de sistema operativo de los 2000: ventanas, dock, música y sonidos sintetizados.',
      en: 'A portfolio shaped like a 2000s operating system: windows, a dock, music and synthesised sounds.',
      ca: 'Un portfolio amb forma de sistema operatiu dels 2000: finestres, dock, música i sons sintetitzats.',
    },
  },
  {
    id: 'camara',
    name: '—',
    object: { es: 'Cámara', en: 'Camera', ca: 'Càmera' },
    desc: { es: 'La siguiente perspectiva.', en: 'The next perspective.', ca: 'La següent perspectiva.' },
  },
];

export const links = [
  { label: 'Instagram', href: 'https://www.instagram.com/soyvertigo/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/environment-artist/' },
  { label: 'ArtStation', href: 'https://www.artstation.com/artwork/QKvAE8' },
  { label: 'GitHub', href: 'https://github.com/Nemestria' },
];

export const t = (s: T, l: Lang) => s[l];
