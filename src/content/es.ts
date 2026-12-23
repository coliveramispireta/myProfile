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
    intro: "Algunos de los proyectos que he desarrollado, entre otros. En cada uno cuento el problema, el proceso y las decisiones técnicas. Los nombres se omiten por confidencialidad.",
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
              "Analizo, desarrollo y mantengo el proceso que lleva las ventas con tarjeta y efectivo hasta SAP: carga de archivos del procesador, conciliación con los depósitos del banco y con los boletos, generación de asientos, validaciones y envío. Abarca impuestos, comisiones, débitos, ajustes y reversas.",
              "Investigo diferencias entre liquidaciones, depósitos y ventas, corrijo reglas contables y atiendo contracargos, reembolsos y partidas pendientes de identificar. También desarrollé la carga masiva del catálogo de comercios y reportes de comisiones y liquidaciones.",
              "Llevo requerimientos e incidencias desde el análisis con el usuario hasta las pruebas y el pase, y preparo el sustento técnico para auditoría SOC.",
            ],
            stack: "DB2 for i (procedimientos almacenados y funciones SQL), Java, ExtJS, Python",
          },
          {
            title: "Facturación electrónica internacional para una aerolínea",
            items: [
              "Construí interfaces de facturación individual y global para varios países: registro, acceso, timbrado y descarga de comprobantes. Trabajé la verificación de correo por código, los roles, el cierre de sesión por inactividad y la descarga en ZIP, y optimicé las tablas del proceso de timbrado.",
            ],
            stack: "Next.js, TypeScript, AWS Cognito",
          },
          {
            title: "Cotizador de boletos para auditoría de tarifas",
            items: [
              "Diseñé y desarrollé la aplicación de escritorio con la que los auditores consultan tarifas y reglas de un boleto. Lee sus componentes en AS/400, consulta el sistema de reservas por SOAP y muestra los resultados en vivo por WebSocket. Incluye actualizador con verificación de integridad y más de 200 pruebas automatizadas.",
            ],
            stack: "React, FastAPI, Tauri, DB2",
          },
          {
            title: "Plataforma de recursos humanos",
            items: [
              "Principal contribuidor del sistema interno de asistencia, turnos y solicitudes. Cada solicitud pasa por la jefatura y luego por RRHH, con notificaciones en tiempo real y registro de auditoría. Las altas y bajas se sincronizan entre AS/400 y Active Directory. También corregí hallazgos de seguridad DAST.",
            ],
            stack: "Next.js, Flask, DB2, Socket.IO, Docker",
          },
          {
            title: "Modernización del sistema de pagos de una aerolínea",
            items: [
              "Participo en la migración de módulos de Java a microservicios NestJS, manteniendo la compatibilidad con el sistema en uso. Un gateway recibe las peticiones de la web y las envía por NATS a los microservicios, que ejecutan los procedimientos de DB2.",
            ],
            stack: "NestJS, NATS, DB2",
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
              "Tuve a cargo el desarrollo frontend, además de tareas de arquitectura y soporte técnico.",
              "Desarrollé el módulo para solicitar acceso al sistema nacional de laboratorios: un registro en cuatro pasos con búsqueda del establecimiento, validación del correo por código, elección de enfermedades y exámenes, y autorización en PDF.",
              "Construí el panel donde los administradores aprueban o rechazan solicitudes, consultan el historial y revisan indicadores por año y un mapa.",
              "Preparé un prototipo para renovar la interfaz del sistema, con portal público, inicio de sesión y tablero de muestras.",
            ],
            stack: "Next.js, React, TypeScript, Tailwind CSS, Highcharts, Leaflet",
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
              "Desarrollé y mantuve interfaces del sistema nacional de información de laboratorios.",
              "Atendí a sus usuarios a nivel nacional, lo que me permitió conocer de primera mano los problemas del día a día.",
              "Trabajé con el equipo de backend para integrar funcionalidades, proponer mejoras y desarrollar nuevos proyectos.",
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
              "Creé el sistema web de trazabilidad de muestras del área: análisis del flujo, arquitectura, desarrollo, seguridad, puesta en marcha y capacitación.",
              "El sistema cubre el recorrido completo de la muestra: recepción, digitación, entrega al laboratorio de destino y rechazos con su motivo.",
              "Me encargué de su soporte, mantenimiento y mejora, en contacto directo con el personal que lo usaba.",
              "Durante la emergencia por COVID-19 lideré al equipo de digitación en las olas de la pandemia y supervisé los grupos de preanálisis del laboratorio.",
              "Coordiné y reporté el flujo de trabajo de preanálisis para mantener la operación en orden.",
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
      { title: "AWS Cloud & Serverless", items: ["Lambda", "API Gateway", "Cognito", "S3", "CloudFront", "EventBridge", "Serverless Framework"] },
      { title: "Entrega y seguridad", items: ["Docker", "Jenkins", "GitHub Actions", "Git", "Active Directory", "ISO/IEC 27001", "Scrum"] },
    ],
  },
  education: {
    title: "Formación",
    studies: [
      { period: "Titulación en trámite", title: "Sistemas Computacionales y Administrativos, estudios concluidos", place: "Universidad Tecnológica Baden Powell (UTBP), México" },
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
