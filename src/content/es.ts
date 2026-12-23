import { projectsEs } from "./projects.es";
import type { Content } from "./types";

export const es: Content = {
  lang: "es",
  meta: {
    title: "Carlos Olivera Mispireta | Desarrollador Full Stack Senior en Lima",
    description:
      "Analista de Sistemas y desarrollador Full Stack con más de 6 años creando software para aerolíneas y salud pública. React, Next.js, Python, NestJS y AWS.",
  },
  nav: {
    label: "Principal",
    skip: "Ir al contenido",
    menu: "Abrir menú",
    close: "Cerrar menú",
    home: "Ir al inicio",
    links: [
      { href: "#proyectos", label: "Proyectos" },
      { href: "#experiencia", label: "Experiencia" },
      { href: "#aporte", label: "En qué aporto" },
      { href: "#formacion", label: "Formación" },
      { href: "#contacto", label: "Contacto" },
    ],
    theme: "Cambiar entre tema claro y oscuro",
    otherLang: { href: "/en", label: "EN", aria: "View this site in English", hrefLang: "en" },
  },
  hero: {
    role: "Analista de Sistemas y Desarrollador Full Stack Senior",
    headline: "Software para operaciones que no pueden parar.",
    intro:
      "Soy Carlos Olivera Mispireta. Llevo más de 6 años creando aplicaciones web para aerolíneas y salud pública: entiendo el proceso con quien lo usa, diseño la solución, la construyo y la acompaño en producción.",
    cv: "Descargar CV",
    contact: "Conversemos",
    photoAlt: "Retrato ilustrado de Carlos Olivera Mispireta, con barba, polo azul marino y cadena dorada",
  },
  facts: [
    { label: "Experiencia", value: "Más de 6 años en desarrollo" },
    { label: "Sectores", value: "Aerolíneas y salud pública" },
    { label: "Ubicación", value: "Lima, Perú (UTC−5)" },
    { label: "Idiomas", value: "Español e inglés técnico" },
  ],
  projects: {
    title: "Proyectos",
    intro: "Seis sistemas por dentro: el problema, el proceso y las decisiones técnicas. Los nombres se omiten por confidencialidad.",
    problemLabel: "El problema",
    roleLabel: "Mi rol",
    processLabel: "Cómo funciona",
    technicalLabel: "Parte técnica",
    stackLabel: "Tecnologías",
    items: projectsEs,
  },
  experience: {
    title: "Experiencia",
    intro: "Empecé en soporte, seguí en salud pública durante la pandemia y hoy trabajo en sistemas para aerolíneas.",
    jobs: [
      {
        period: "Oct 2024 – Actualidad",
        role: "Analista de Sistemas (Full Stack Senior)",
        company: "Miami Technology Group (Miatech) / Air France Processing Center S.A.C.",
        groups: [
          {
            title: "Medios de pago y contabilidad para una aerolínea internacional",
            items: [
              "Desarrollo y mantengo la generación de asientos contables hacia SAP: ventas con tarjeta y efectivo, impuestos, comisiones, ajustes y reversas.",
              "Investigo diferencias entre liquidaciones, depósitos y ventas, y corrijo reglas y validaciones contables.",
              "Desarrollé la carga masiva del catálogo de comercios con validación de todo o nada.",
              "Llevo cada requerimiento desde el análisis con el usuario hasta el pase, y preparo el sustento técnico para auditoría SOC.",
            ],
          },
          {
            title: "Otros sistemas",
            items: [
              "Construí interfaces de facturación electrónica individual y global para varios países, de una aerolínea internacional.",
              "Participo en la migración de módulos de pagos de Java a microservicios NestJS, sin romper la compatibilidad con el sistema en uso.",
            ],
          },
        ],
      },
      {
        period: "Mar 2024 – Dic 2025",
        role: "Frontend Senior, responsable del frontend",
        company: "Instituto Nacional de Salud, Oficina de Tecnologías de la Información",
        groups: [
          {
            items: [
              "Tuve a cargo la parte frontend: programación, arquitectura y soporte técnico.",
              "Desarrollé el frontend para solicitar y aprobar accesos al sistema nacional de laboratorios.",
            ],
          },
        ],
      },
      {
        period: "May 2023 – Mar 2024",
        role: "Frontend Senior",
        company: "Instituto Nacional de Salud, Subdirección de Gestión de Laboratorios",
        groups: [
          {
            items: [
              "Desarrollé y mantuve interfaces del sistema nacional de información de laboratorios y atendí a sus usuarios a nivel nacional.",
            ],
          },
        ],
      },
      {
        period: "May 2020 – May 2023",
        role: "Desarrollador Full Stack",
        company: "Instituto Nacional de Salud, Recepción y Obtención de Muestras",
        groups: [
          {
            items: [
              "Creé el sistema web de trazabilidad de muestras del área, desde el análisis del flujo hasta la puesta en marcha y la capacitación.",
              "Durante la emergencia por COVID-19 lideré al equipo de digitación y supervisé los grupos de preanálisis del laboratorio.",
            ],
          },
        ],
      },
    ],
  },
  value: {
    title: "En qué aporto",
    intro: "Lo que puedo asumir desde el primer proyecto.",
    items: [
      {
        title: "Interfaces que la gente entiende",
        text: "Paneles, formularios por pasos y flujos de aprobación en React y Next.js, pensados con quien los usa a diario.",
      },
      {
        title: "Backend e integraciones",
        text: "API en Python y Node.js conectadas con lo que ya existe: AS/400, Active Directory, SAP o servicios SOAP.",
      },
      {
        title: "Modernización sin detener la operación",
        text: "Migración por módulos de sistemas heredados a arquitecturas actuales, cuidando la compatibilidad.",
      },
      {
        title: "Nube e inteligencia artificial",
        text: "Aplicaciones serverless en AWS e IA con límites claros: cada dato importante sale de reglas verificables.",
      },
      {
        title: "Pagos y contabilidad",
        text: "Conciliación, liquidaciones, contracargos y facturación electrónica. Hablo el idioma del área financiera.",
      },
      {
        title: "Responsabilidad de principio a fin",
        text: "Asumo el frontend completo, de la arquitectura al soporte, y mantengo el orden bajo presión, como en plena emergencia sanitaria.",
      },
    ],
  },
  stack: {
    title: "Tecnologías",
    groups: [
      { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "ExtJS", "MUI", "Tailwind CSS"] },
      { title: "Backend", items: ["Python", "Flask", "FastAPI", "Java", "Node.js", "NestJS", "Express", "REST", "SOAP", "WebSocket"] },
      { title: "Datos", items: ["DB2 for i (AS/400)", "Procedimientos almacenados", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "DynamoDB"] },
      { title: "AWS serverless", items: ["Lambda", "API Gateway", "Cognito", "S3", "CloudFront", "EventBridge", "Serverless Framework"] },
      { title: "Entrega y seguridad", items: ["Docker", "Jenkins", "GitHub Actions", "Git", "Active Directory", "ISO/IEC 27001", "Scrum"] },
    ],
  },
  education: {
    title: "Formación",
    studies: [
      { period: "Titulación en trámite", title: "Estudios universitarios concluidos", place: "Universidad Tecnológica Baden Powell (UTBP), México" },
      {
        period: "2023 – 2024",
        title: "Full Stack Web Developer, 800 horas",
        place: "Henry",
        link: { href: "https://www.youtube.com/watch?v=L0moE2LJ9AA", label: "Ver el proyecto final en YouTube" },
      },
      { period: "2019 – 2021", title: "Computación e Informática, título profesional técnico", place: "Instituto de Educación Superior José Carlos Mariátegui" },
    ],
    certTitle: "Certificaciones y cursos",
    certs: [
      { year: "2025", title: "Interpretación de la norma ISO/IEC 27001:2022", place: "XT Consulting" },
      { year: "2024", title: "Scrum Foundation Professional Certificate", place: "CertiProf" },
      { year: "2024", title: "Especialización en Programación Web", place: "Netzun" },
      { year: "2023", title: "Desarrollo Web Full Stack con especialización Frontend, 240 horas", place: "I.E.S.P. Eric Berne" },
    ],
  },
  contact: {
    title: "Conversemos",
    intro: "Cuéntame qué necesita tu equipo. Escribe aquí y envíalo por WhatsApp o por correo, como prefieras.",
    direct: "O escríbeme directo",
    form: {
      name: "Nombre",
      company: "Empresa",
      email: "Correo",
      reason: "Motivo",
      reasons: ["Oportunidad laboral", "Proyecto o consultoría", "Otro"],
      message: "Mensaje",
      optional: "opcional",
      whatsapp: "Enviar por WhatsApp",
      mail: "Enviar por correo",
      hint: "Se abrirá tu aplicación con el mensaje listo. Esta página no guarda tus datos.",
      errors: {
        name: "Escribe tu nombre.",
        email: "Escribe un correo válido, como nombre@empresa.com.",
        message: "Escribe un mensaje.",
      },
      subject: "Contacto desde tu portafolio",
      greeting: "Hola, Carlos. Te escribo desde tu portafolio.",
    },
  },
  footer: { text: "Diseñado y desarrollado por Carlos Olivera Mispireta en Lima, Perú.", top: "Volver arriba" },
  notFound: { title: "Esta página no existe", text: "Puede que el enlace haya cambiado.", back: "Ir al inicio" },
};
