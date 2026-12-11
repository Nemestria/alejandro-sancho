// Showcase copy in ES / EN / CA (user decision 2026-12-10, lámina 15 q5).
// Spanish is the user's own text (vertigo-stuff/.auto/marca/textos_portfolio_2026-12-11.md);
// EN and CA are adapted from it by Claude. Keep facts, never add invented figures.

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
    es: 'Soy Alejandro Sancho «Vértigo». Diseño 3D, web, entornos digitales e interactivos para proyectos con alma que buscan destacar y comunicarse de una forma actualizada.',
    en: 'I’m Alejandro Sancho, aka Vértigo. I design 3D, websites, and digital and interactive environments for projects with soul that want to stand out and speak in a current way.',
    ca: 'Sóc l’Alejandro Sancho «Vértigo». Dissenyo 3D, web, entorns digitals i interactius per a projectes amb ànima que volen destacar i comunicar-se d’una manera actual.',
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
    // No visible headline: the brand V sits in the middle of the ASCII sea (user, 2026-12-11).
    // The h1 stays for screen readers and search engines.
    h1: { es: 'Vértigo · Alejandro Sancho, creativo digital', en: 'Vértigo · Alejandro Sancho, digital creative', ca: 'Vértigo · Alejandro Sancho, creatiu digital' },
    // Console line: intro, then the link, then an ending that types out and rotates.
    intro: {
      es: 'Bienvenido a mi portfolio, disfruta de mi trabajo y',
      en: 'Welcome to my portfolio. Enjoy the work, and',
      ca: 'Benvingut al meu portfolio, gaudeix de la feina i',
    },
    cta: { es: 'pulsa aquí', en: 'click here', ca: 'clica aquí' },
    endings: {
      es: ['para que trabajemos juntos.', 'para actualizar tu proyecto a un sistema mejor.', 'para perder el miedo al vértigo.', 'para construir un universo visual único.'],
      en: ['so we can work together.', 'to move your project onto a better system.', 'to lose your fear of vertigo.', 'to build a one-of-a-kind visual universe.'],
      ca: ['perquè treballem junts.', 'per actualitzar el teu projecte a un sistema millor.', 'per perdre la por al vertigen.', 'per construir un univers visual únic.'],
    },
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
    title: { es: 'De la idea al resultado', en: 'From idea to result', ca: 'De la idea al resultat' },
    ai: {
      es: 'Aprender y construir una buena base de conocimiento me ha ayudado a sacar el máximo provecho de la IA. Yo me encargo del diseño y las decisiones, y me apoyo en la inteligencia artificial para acelerar mi trabajo.',
      en: 'Learning and building a solid knowledge base is what lets me get the most out of AI. I handle the design and the decisions, and lean on artificial intelligence to speed up my work.',
      ca: 'Aprendre i construir una bona base de coneixement m’ha ajudat a treure el màxim profit de la IA. Jo m’encarrego del disseny i les decisions, i em recolzo en la intel·ligència artificial per accelerar la feina.',
    },
  },
  skills: {
    kicker: { es: '04 · Herramientas', en: '04 · Tools', ca: '04 · Eines' },
    title: { es: 'Mi stack tecnológico', en: 'My tech stack', ca: 'El meu stack tecnològic' },
    provisional: { es: 'Logo provisional', en: 'Provisional logo', ca: 'Logo provisional' },
  },
  timeline: {
    kicker: { es: '05 · Trayectoria', en: '05 · Path', ca: '05 · Trajectòria' },
    title: { es: 'De dónde vengo', en: 'Where I come from', ca: "D'on vinc" },
  },
  persp: {
    kicker: { es: '06 · Perspectivas', en: '06 · Perspectives', ca: '06 · Perspectives' },
    title: { es: 'Otras formas de ver mi trabajo', en: 'Other ways to see my work', ca: 'Altres maneres de veure la meva feina' },
    lead: {
      es: 'Las perspectivas ayudan a empatizar y a ver las cosas de otra forma. Aquí puedes explorar trabajos sin terminar, descartados e incluso proyectos en construcción.',
      en: 'Perspectives help you empathise and see things differently. Here you can explore unfinished work, discarded ideas and even projects still under construction.',
      ca: 'Les perspectives ajuden a empatitzar i a veure les coses d’una altra manera. Aquí pots explorar treballs sense acabar, descartats i fins i tot projectes en construcció.',
    },
    desktop: { es: 'Mejor en ordenador', en: 'Best on a computer', ca: 'Millor a l’ordinador' },
    enter: { es: 'Entrar', en: 'Enter', ca: 'Entrar' },
    soon: { es: 'Próximamente', en: 'Coming soon', ca: 'Properament' },
    video: { es: 'Vídeo en preparación', en: 'Video in progress', ca: 'Vídeo en preparació' },
  },
  contact: {
    kicker: { es: '07 · Contacto', en: '07 · Contact', ca: '07 · Contacte' },
    // The title types and erases like a console, rotating through these (user, 2026-12-11).
    titles: {
      es: ['¿Hablamos?', '¿Trabajamos?', '¿Necesitas ayuda?', '¿Tienes vértigo?', '¿Saltamos?'],
      en: ['Shall we talk?', 'Shall we work?', 'Need a hand?', 'Got vertigo?', 'Shall we jump?'],
      ca: ['En parlem?', 'Treballem?', 'Necessites ajuda?', 'Tens vertigen?', 'Saltem?'],
    },
    lead: {
      es: 'Para encargos de 3D, webs o sistemas de marca, o para contarme un proyecto. Escríbeme.',
      en: 'For 3D, websites or brand systems, or just to tell me about a project. Write to me.',
      ca: 'Per a encàrrecs de 3D, webs o sistemes de marca, o per explicar-me un projecte. Escriu-me.',
    },
    form: {
      name: { es: 'Nombre', en: 'Name', ca: 'Nom' },
      email: { es: 'Email', en: 'Email', ca: 'Email' },
      message: { es: 'Cuéntame tu proyecto', en: 'Tell me about your project', ca: 'Explica’m el teu projecte' },
      send: { es: 'Enviar', en: 'Send', ca: 'Envia' },
      sending: { es: 'Enviando…', en: 'Sending…', ca: 'Enviant…' },
      ok: { es: 'Recibido. Te contesto pronto.', en: 'Got it. I’ll get back to you soon.', ca: 'Rebut. Et contesto aviat.' },
      error: { es: 'No se ha podido enviar. Escríbeme a', en: 'It couldn’t be sent. Write to me at', ca: 'No s’ha pogut enviar. Escriu-me a' },
      privacy: {
        es: 'Uso tus datos solo para responderte; no se guardan en ninguna base de datos.',
        en: 'Your details are used only to reply to you; they are not stored in any database.',
        ca: 'Faig servir les teves dades només per respondre’t; no es guarden en cap base de dades.',
      },
    },
  },
  notFound: {
    kicker: { es: 'Error 404', en: 'Error 404', ca: 'Error 404' },
    title: { es: 'Aquí no hay suelo.', en: 'No floor here.', ca: 'Aquí no hi ha terra.' },
    lead: { es: 'Esta página no existe o se ha movido.', en: 'This page does not exist or has moved.', ca: 'Aquesta pàgina no existeix o s’ha mogut.' },
    back: { es: 'Volver al inicio', en: 'Back to home', ca: 'Torna a l’inici' },
  },
  footer: { copy: '© 2026 Alejandro Sancho' },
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

/** Tools. `icon` = key in i18n/icons.ts (Simple Icons); without one, `mono` is a PROVISIONAL monogram
 *  until the user draws the logo. `use` = what the user uses it for (user, 2026-12-11). */
export interface Tool { name: string; icon?: string; mono?: string; use: T }
export const TOOLS: Record<string, Tool> = {
  blender: { name: 'Blender', icon: 'blender', use: { es: 'Modelado y escenas', en: 'Modelling and scenes', ca: 'Modelatge i escenes' } },
  '3dsmax': { name: '3ds Max', mono: '3ds', use: { es: 'Modelado y retopo', en: 'Modelling and retopo', ca: 'Modelatge i retopo' } },
  zbrush: { name: 'ZBrush', mono: 'Zb', use: { es: 'Esculpido high poly', en: 'High-poly sculpting', ca: 'Escultura high poly' } },
  rizomuv: { name: 'RizomUV', mono: 'Rz', use: { es: 'UVs', en: 'UVs', ca: 'UVs' } },
  painter: { name: 'Substance Painter', mono: 'Pt', use: { es: 'Texturizado PBR', en: 'PBR texturing', ca: 'Texturització PBR' } },
  designer: { name: 'Substance Designer', mono: 'Ds', use: { es: 'Materiales procedurales', en: 'Procedural materials', ca: 'Materials procedurals' } },
  unreal: { name: 'Unreal Engine 5.6', icon: 'unrealengine', use: { es: 'Montaje, luz y render en tiempo real', en: 'Assembly, lighting and real-time render', ca: 'Muntatge, llum i render en temps real' } },
  unity: { name: 'Unity 6', icon: 'unity', use: { es: 'Juegos e interactivos', en: 'Games and interactive work', ca: 'Jocs i interactius' } },
  marmoset: { name: 'Marmoset Toolbag', mono: 'Mt', use: { es: 'Renders de presentación', en: 'Presentation renders', ca: 'Renders de presentació' } },
  astro: { name: 'Astro', icon: 'astro', use: { es: 'Webs estáticas y rápidas', en: 'Fast static websites', ca: 'Webs estàtiques i ràpides' } },
  react: { name: 'React + R3F', icon: 'react', use: { es: 'Interfaces y 3D con componentes', en: 'Interfaces and component-based 3D', ca: 'Interfícies i 3D amb components' } },
  three: { name: 'Three.js / GLSL', icon: 'threedotjs', use: { es: '3D y shaders en la web', en: '3D and shaders on the web', ca: '3D i shaders al web' } },
  vue: { name: 'Vue 3', icon: 'vuedotjs', use: { es: 'Herramientas internas', en: 'Internal tools', ca: 'Eines internes' } },
  tailwind: { name: 'Tailwind', icon: 'tailwindcss', use: { es: 'Estilos con tokens', en: 'Token-based styling', ca: 'Estils amb tokens' } },
  workers: { name: 'Cloudflare Workers', icon: 'cloudflareworkers', use: { es: 'Back-end en el edge', en: 'Back-end on the edge', ca: 'Back-end a l’edge' } },
  supabase: { name: 'Supabase', icon: 'supabase', use: { es: 'Datos y autenticación', en: 'Data and auth', ca: 'Dades i autenticació' } },
  photoshop: { name: 'Photoshop', icon: 'adobephotoshop', use: { es: 'Retoque y composición', en: 'Retouching and compositing', ca: 'Retoc i composició' } },
  illustrator: { name: 'Illustrator', icon: 'adobeillustrator', use: { es: 'Logos y vectores', en: 'Logos and vectors', ca: 'Logos i vectors' } },
  indesign: { name: 'InDesign', icon: 'adobeindesign', use: { es: 'Tarifas y maquetación', en: 'Price lists and layout', ca: 'Tarifes i maquetació' } },
  aftereffects: { name: 'After Effects', icon: 'adobeaftereffects', use: { es: 'Motion graphics', en: 'Motion graphics', ca: 'Motion graphics' } },
  premiere: { name: 'Premiere', icon: 'adobepremierepro', use: { es: 'Edición de vídeo', en: 'Video editing', ca: 'Edició de vídeo' } },
  figma: { name: 'Figma', icon: 'figma', use: { es: 'Prototipos web y apps', en: 'Web and app prototypes', ca: 'Prototips web i apps' } },
};

export const skills: { area: T; items: string[] }[] = [
  { area: { es: '3D', en: '3D', ca: '3D' }, items: ['blender', '3dsmax', 'zbrush', 'painter', 'designer', 'unreal', 'unity', 'marmoset'] },
  { area: { es: 'Web', en: 'Web', ca: 'Web' }, items: ['astro', 'react', 'three', 'vue', 'tailwind', 'workers', 'supabase'] },
  { area: { es: 'Diseño gráfico', en: 'Graphic design', ca: 'Disseny gràfic' }, items: ['photoshop', 'illustrator', 'indesign', 'aftereffects', 'premiere', 'figma'] },
];

// Lámina 15 q4 = A: education + eXplorins + Hortícola; earlier jobs grouped in one line.
export const timeline: { when: string; what: T; where: string; url?: string; key?: boolean }[] = [
  { when: '2016–2021', what: { es: 'Comunicació i Indústries Culturals', en: 'Communication and Cultural Industries', ca: 'Comunicació i Indústries Culturals' }, where: 'Universitat de Barcelona' },
  { when: '2017–2023', what: { es: 'Atención al cliente, comunicación y WordPress', en: 'Customer care, communications and WordPress', ca: 'Atenció al client, comunicació i WordPress' }, where: 'Holaluz · Alzueta Gallery · Ticketmaster' },
  { when: '2021–2023', what: { es: 'Animación 3D, Juegos y Entornos Interactivos', en: '3D Animation, Games and Interactive Environments', ca: 'Animació 3D, Jocs i Entorns Interactius' }, where: 'iFP' },
  { when: '2022–2023', what: { es: 'Artista 3D y AR', en: '3D and AR artist', ca: 'Artista 3D i AR' }, where: 'eXplorins', url: 'https://explorins.com' },
  { when: '2024–2025', what: { es: 'Máster Prop & Environment Art', en: 'Prop & Environment Art master', ca: 'Màster Prop & Environment Art' }, where: 'Virtual Architects', url: 'https://virtualarchitects.es', key: true },
  { when: '2025 →', what: { es: 'Diseño gráfico y desarrollo web', en: 'Graphic design and web development', ca: 'Disseny gràfic i desenvolupament web' }, where: 'Hortícola de Pedralbes' },
  { when: '2026 →', what: { es: 'Máster en Diseño y Programación de Videojuegos', en: 'Game Design and Programming master', ca: 'Màster en Disseny i Programació de Videojocs' }, where: 'UOC' },
];

/** Perspectivas: one-off sites. `object` = the user's 3D model that will be the door (blockouts until modelled).
 *  Names glitch on hover and rebuild letter by letter (user, 2026-12-11); `tag` marks archived ones. */
export const perspectivas: { id: string; name: T; object: T; href?: string; external?: boolean; tag?: T; desc: T }[] = [
  {
    id: 'crt-room',
    name: { es: '3D Room', en: '3D Room', ca: '3D Room' },
    object: { es: 'Ordenador', en: 'Computer', ca: 'Ordinador' },
    href: '/perspectivas/crt-room/',
    desc: { es: 'Una habitación. Un ordenador encendido. Entra.', en: 'A room. A computer left on. Step in.', ca: 'Una habitació. Un ordinador encès. Entra.' },
  },
  {
    id: 'y2k-os',
    name: { es: 'OS Experiment', en: 'OS Experiment', ca: 'OS Experiment' },
    object: { es: 'Consola', en: 'Console', ca: 'Consola' },
    href: 'https://portfolio-ashen-sigma-63gx2gi92g.vercel.app',
    external: true,
    tag: { es: 'Archivo 2025', en: 'Archive 2025', ca: 'Arxiu 2025' },
    desc: { es: 'Un sistema de otra época. Arranca y mira.', en: 'A system from another era. Boot it up and look around.', ca: 'Un sistema d’una altra època. Arrenca’l i mira.' },
  },
  {
    id: 'camara',
    name: { es: '¿Qué será lo siguiente que construya?', en: 'What will I build next?', ca: 'Què serà el següent que construeixi?' },
    object: { es: 'Cámara', en: 'Camera', ca: 'Càmera' },
    desc: { es: '', en: '', ca: '' },
  },
];

export const links = [
  { label: 'Instagram', href: 'https://www.instagram.com/soyvertigo/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/environment-artist/' },
  { label: 'ArtStation', href: 'https://www.artstation.com/artwork/QKvAE8' },
  { label: 'GitHub', href: 'https://github.com/Nemestria' },
];

export const t = (s: T, l: Lang) => s[l];
