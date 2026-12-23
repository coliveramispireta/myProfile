export type Lang = "es" | "en";

/** Un nodo del diagrama. `key` resalta la pieza que explica el proyecto. */
export type DiagramNode = { id: string; label: string; key?: boolean };

export type Diagram = {
  /** Filas de arriba hacia abajo, con 1 a 3 nodos cada una. */
  rows: DiagramNode[][];
  edges: [from: string, to: string][];
  /** Descripción para lectores de pantalla. */
  alt: string;
  /** Qué significa el nodo resaltado. */
  caption: string;
};

export type Detail = { title: string; text: string };

/** Sin nombres de productos ni de empresas: el repositorio es público. */
export type Project = {
  id: string;
  title: string;
  tagline: string;
  status: string;
  problem: string;
  role: string;
  process: Detail[];
  technical: Detail[];
  stack: string[];
  diagram: Diagram;
};

export type Job = {
  period: string;
  role: string;
  company: string;
  groups: { title?: string; items: string[]; stack?: string }[];
};

export type Content = {
  lang: Lang;
  meta: { title: string; description: string };
  nav: {
    label: string;
    skip: string;
    menu: string;
    close: string;
    home: string;
    links: { href: string; label: string }[];
    theme: string;
    otherLang: { href: string; label: string; aria: string; hrefLang: Lang };
  };
  hero: {
    role: string;
    headline: string;
    intro: string;
    cv: string;
    cvNote?: string;
    contact: string;
    photoAlt: string;
  };
  facts: { label: string; value: string }[];
  projects: {
    title: string;
    intro: string;
    problemLabel: string;
    roleLabel: string;
    processLabel: string;
    technicalLabel: string;
    stackLabel: string;
    items: Project[];
  };
  experience: { title: string; intro: string; jobs: Job[] };
  value: { title: string; intro: string; items: { title: string; text: string }[] };
  stack: { title: string; groups: { title: string; items: string[] }[] };
  education: {
    title: string;
    studies: { period: string; title: string; place: string; link?: { href: string; label: string } }[];
    certTitle: string;
    certs: { year: string; title: string; place: string }[];
  };
  contact: {
    title: string;
    intro: string;
    direct: string;
    form: {
      name: string;
      company: string;
      email: string;
      reason: string;
      reasons: string[];
      message: string;
      optional: string;
      whatsapp: string;
      mail: string;
      hint: string;
      errors: { name: string; email: string; message: string };
      subject: string;
      greeting: string;
    };
  };
  footer: { text: string; top: string };
  notFound: { title: string; text: string; back: string };
};
