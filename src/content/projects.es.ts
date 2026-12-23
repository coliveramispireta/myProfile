import type { Project } from "./types";

export const projectsEs: Project[] = [
  {
    id: "ia-documentos",
    title: "Plataforma de IA que responde con los documentos de cada empresa",
    tagline: "RAG empresarial: preguntas en lenguaje natural, respuestas con la fuente citada",
    status: "Proyecto en equipo",
    problem:
      "Un modelo de lenguaje no conoce los documentos internos de una empresa y, si no sabe algo, puede inventarlo. RAG (generación aumentada por recuperación) lo resuelve: primero busca la información en las fuentes de la empresa y después redacta la respuesta solo con lo que encontró.",
    role: "Participé en el producto de punta a punta, junto al equipo: análisis de la necesidad, diseño de la solución, elección de tecnologías y definición de los flujos, desde la carga de documentos hasta la respuesta. En el desarrollo de la plataforma trabajé en los portales web, la edición de agentes y flujos de trabajo, las API que los conectan y la seguridad de acceso, con roles, sesiones y segundo factor.",
    process: [
      { title: "Ingesta", text: "Se cargan documentos y datos. Cada archivo se convierte en texto estructurado, conservando secciones y tablas." },
      { title: "Fragmentación", text: "El contenido se divide en fragmentos con sentido propio, cada uno enlazado a su documento de origen." },
      { title: "Indexación", text: "Cada fragmento se guarda como vector, que representa su significado, y en un índice de palabras clave." },
      { title: "Búsqueda híbrida", text: "La pregunta se busca de las dos formas a la vez: por significado y por término exacto, útil para códigos y nombres." },
      { title: "Fusión y reordenamiento", text: "Los dos resultados se combinan en una sola lista y se reordenan para dejar arriba lo más relevante." },
      { title: "Generación", text: "El modelo recibe la pregunta y esos fragmentos, y redacta la respuesta a partir de ellos." },
      { title: "Verificación", text: "Cada afirmación se contrasta con la evidencia. Si no hay respaldo suficiente, el sistema lo dice en lugar de inventar." },
    ],
    technical: [
      { title: "Recuperación", text: "Búsqueda densa y BM25 en Qdrant, con fusión RRF (combina posiciones, no puntajes) y reordenamiento posterior." },
      { title: "Datos separados por empresa", text: "La organización se obtiene de la sesión validada, nunca de lo que envía el navegador, y filtra cada consulta." },
      { title: "Datos tabulares", text: "Las preguntas sobre cifras se resuelven con SQL de solo lectura y validado, en vez de pedirle al modelo que calcule." },
      { title: "Agentes y flujos", text: "Los agentes usan herramientas con límites de pasos, costo y tiempo, y las acciones sensibles pueden requerir aprobación." },
      { title: "Trazabilidad", text: "Cada respuesta guarda qué se buscó, qué fragmentos se usaron y cuánto tardó cada paso." },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Qdrant", "PostgreSQL", "Redis", "Docker"],
    diagram: {
      rows: [
        [{ id: "docs", label: "Documentos y datos" }],
        [
          { id: "idx", label: "Fragmentos e índices" },
          { id: "q", label: "Pregunta" },
        ],
        [
          { id: "vec", label: "Por significado" },
          { id: "lex", label: "Por palabra clave" },
        ],
        [{ id: "fus", label: "Fusión y reordenamiento", key: true }],
        [{ id: "llm", label: "Modelo de lenguaje" }],
        [{ id: "ver", label: "Verificación", key: true }],
        [{ id: "res", label: "Respuesta con fuentes" }],
      ],
      edges: [["docs", "idx"], ["idx", "vec"], ["idx", "lex"], ["q", "vec"], ["q", "lex"], ["vec", "fus"], ["lex", "fus"], ["fus", "llm"], ["llm", "ver"], ["ver", "res"]],
      alt: "Los documentos se fragmentan e indexan. La pregunta se busca por significado y por palabra clave, los resultados se fusionan y reordenan, el modelo de lenguaje redacta, se verifica la evidencia y sale una respuesta con fuentes.",
      caption: "Resaltado: los pasos que más influyen en la calidad de la respuesta.",
    },
  },
  {
    id: "autos",
    title: "Cotizador inteligente para compra y venta de autos usados",
    tagline: "De unas fotos y una conversación a una decisión de compra con números",
    status: "Proyecto propio, en producción",
    problem:
      "Quien revende autos decide en minutos si un precio conviene, con anuncios dispersos y gastos que se olvidan al calcular la ganancia.",
    role: "Diseñé y desarrollé el producto completo: reglas de negocio, interfaz, API, integración de IA e infraestructura en la nube.",
    process: [
      { title: "Conversación", text: "El usuario describe el auto y adjunta fotos. El asistente arma la ficha y pregunta solo lo que falta." },
      { title: "Mercado", text: "Busca anuncios similares y los guarda como comparables, con fuente, fecha y enlace." },
      { title: "Cálculo", text: "Un motor de reglas ajusta los comparables, descarta precios fuera de rango y estima valor, ganancia y retorno." },
      { title: "Decisión", text: "Entrega un veredicto claro: comprar, negociar, evaluar o descartar." },
      { title: "Seguimiento", text: "Si se compra, el auto pasa a stock con sus gastos, publicaciones y ofertas hasta la venta." },
      { title: "Aprendizaje", text: "El resultado real de cada venta calibra las siguientes estimaciones." },
    ],
    technical: [
      { title: "IA con límites", text: "El modelo conversa y extrae datos, pero no calcula. Un verificador contrasta los números de sus respuestas." },
      { title: "Motor independiente", text: "La lógica de precios es un paquete puro, sin red ni base de datos: la misma entrada da siempre el mismo resultado." },
      { title: "Datos", text: "DynamoDB con una sola tabla. Cada cotización es inmutable, así que se puede revisar por qué se tomó una decisión." },
      { title: "Seguridad", text: "Acceso con Cognito y JWT. Las fotos suben directo a un almacenamiento privado con enlaces temporales." },
      { title: "Entrega", text: "Monorepo con contratos compartidos entre web y API, pruebas y despliegue automático por entorno." },
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "S3", "CloudFront", "Vitest"],
    diagram: {
      rows: [
        [{ id: "app", label: "App web instalable" }],
        [{ id: "api", label: "API serverless" }],
        [
          { id: "ia", label: "Asistente de IA" },
          { id: "motor", label: "Motor de precios", key: true },
        ],
        [{ id: "db", label: "DynamoDB" }],
      ],
      edges: [["app", "api"], ["api", "ia"], ["api", "motor"], ["ia", "db"], ["motor", "db"]],
      alt: "La app web instalable llama a una API serverless, que usa un asistente de IA y un motor de precios. Ambos trabajan con DynamoDB.",
      caption: "Los precios salen del motor de reglas, nunca de la IA.",
    },
  },
  {
    id: "laboratorio",
    title: "Trazabilidad de muestras para laboratorios",
    tagline: "Cada muestra, ubicada desde que llega hasta su disposición final",
    status: "Diseño original y rediseño moderno, en desarrollo activo",
    problem:
      "Un laboratorio que recibe muestras de muchos establecimientos necesita saber dónde está cada una, quién la tuvo y por qué se rechazó. Con registros sueltos, esa respuesta toma tiempo y se presta a errores.",
    role: "Diseñé la solución original junto al personal del área: levanté el proceso, definí las etapas, la desarrollé, la puse en marcha y capacité a los usuarios. Después la rediseñé con una arquitectura moderna.",
    process: [
      { title: "Recepción", text: "Se registra la muestra con un código único, su origen y el examen solicitado." },
      { title: "Traslado entre sedes", text: "Cada envío y cada recepción quedan registrados, de modo que siempre se sabe quién la tiene." },
      { title: "Evaluación y codificación", text: "Se revisa que cumpla los criterios. Si un cuadro requiere varios exámenes, se generan submuestras enlazadas." },
      { title: "Digitación", text: "Las muestras se asignan al equipo que completa la información." },
      { title: "Entrega y disposición final", text: "Se alistan para el laboratorio de destino y se cierra el recorrido." },
      { title: "Rechazos", text: "Pueden ocurrir en cualquier etapa, siempre con un motivo y un responsable." },
    ],
    technical: [
      { title: "Rediseño por capas", text: "Pasé a una interfaz en Next.js, una API en NestJS y una base relacional, cada una con su responsabilidad." },
      { title: "Integridad y auditoría", text: "Las relaciones se validan en la base, y cada cambio guarda quién lo hizo, el valor anterior y el nuevo." },
      { title: "Tiempo real", text: "Los avisos llegan por WebSocket solo a la sede que corresponde." },
      { title: "Informe analítico", text: "Tendencias, anomalías y pronósticos calculados por código, de modo que el resultado se puede explicar y repetir." },
      { title: "Migración histórica", text: "Los registros anteriores se cargan con validación previa, para detectar errores antes de escribir." },
      { title: "Despliegue", text: "Contenedores Docker detrás de Nginx, con entornos separados de desarrollo y producción." },
    ],
    stack: ["Next.js", "React", "MUI", "NestJS", "TypeORM", "MySQL", "Socket.IO", "Firebase Auth", "Docker", "Nginx"],
    diagram: {
      rows: [
        [{ id: "web", label: "Web en Next.js" }],
        [{ id: "api", label: "API en NestJS" }],
        [
          { id: "aud", label: "Auditoría", key: true },
          { id: "live", label: "Avisos" },
          { id: "rep", label: "Informes" },
        ],
        [{ id: "db", label: "MySQL" }],
      ],
      edges: [["web", "api"], ["api", "aud"], ["api", "live"], ["api", "rep"], ["aud", "db"], ["live", "db"], ["rep", "db"]],
      alt: "La web en Next.js llama a una API en NestJS con auditoría, avisos en vivo e informes, sobre una base MySQL.",
      caption: "La auditoría acompaña a la muestra en todo su recorrido.",
    },
  },
  {
    id: "personas",
    title: "Gestión de personas, asistencia y accesos",
    tagline: "Marcaciones, turnos, solicitudes y cuentas en un solo sistema",
    status: "Sistema interno empresarial, en uso",
    problem:
      "Marcaciones, vacaciones, horas extra y cuentas de acceso pasaban por personas y sistemas distintos, incluido un servidor corporativo de larga trayectoria que no se podía reemplazar.",
    role: "Soy el principal contribuidor. Participo desde el análisis con Recursos Humanos hasta el despliegue, en la interfaz, la API y la integración con los sistemas existentes.",
    process: [
      { title: "Marcación", text: "El colaborador registra su asistencia con foto y ubicación, según el turno que tiene ese día." },
      { title: "Solicitud", text: "Pide vacaciones, permisos, licencias u horas extra desde su portal y adjunta el sustento." },
      { title: "Aprobación", text: "La jefatura da el visto bueno y Recursos Humanos resuelve. Cada paso avisa al siguiente en tiempo real." },
      { title: "Alta", text: "Al registrar a una persona se crea también su cuenta corporativa, en el área que le corresponde." },
      { title: "Baja", text: "La cuenta se deshabilita y se guarda su estado anterior, para poder reactivarla si hace falta." },
    ],
    technical: [
      { title: "Integración con lo existente", text: "Una API en Flask conecta la web moderna con DB2 en AS/400 sin alterar los sistemas que ya dependen de esos datos." },
      { title: "Permisos por organigrama", text: "La jefatura se deduce de la estructura de la empresa: si cambia el organigrama, cambian los permisos." },
      { title: "Operaciones entre dos sistemas", text: "Si falla la creación de una cuenta en Active Directory, el sistema la revierte para no dejar datos a medias." },
      { title: "Tiempo real desacoplado", text: "Las notificaciones corren en un servicio aparte. Si se cae, la solicitud se guarda igual." },
      { title: "Seguridad", text: "Bitácora de auditoría y corrección de hallazgos de análisis dinámico (DAST)." },
    ],
    stack: ["Next.js", "TypeScript", "MUI", "Python", "Flask", "DB2 for i", "Active Directory", "Socket.IO", "Docker", "Jenkins"],
    diagram: {
      rows: [
        [{ id: "portal", label: "Portales por rol" }],
        [
          { id: "api", label: "API y aprobaciones", key: true },
          { id: "rt", label: "Avisos en vivo" },
        ],
        [
          { id: "db", label: "DB2 en AS/400" },
          { id: "ad", label: "Active Directory" },
        ],
      ],
      edges: [["portal", "api"], ["portal", "rt"], ["api", "db"], ["api", "ad"]],
      alt: "Los portales por rol usan una API con aprobaciones y un servicio de avisos en vivo. La API se conecta con DB2 en AS/400 y con Active Directory.",
      caption: "Un alta o una baja actualiza los dos sistemas.",
    },
  },
  {
    id: "tarifas",
    title: "Auditoría de tarifas aéreas",
    tagline: "De un número de boleto a sus tarifas y reglas, sin escribir comandos",
    status: "Aplicación de escritorio empresarial",
    problem:
      "Para auditar un boleto había que reunir sus datos en un sistema, escribir comandos a mano en otro y comparar los resultados. Un dato mal copiado cambiaba la conclusión.",
    role: "Diseñé y desarrollé la aplicación, desde el núcleo de negocio hasta el instalador y el sistema de actualizaciones.",
    process: [
      { title: "Boleto", text: "El auditor ingresa el número y la aplicación lee sus tramos y componentes de tarifa." },
      { title: "Consultas", text: "Con esos datos arma los comandos que antes se escribían a mano." },
      { title: "Ejecución", text: "Consulta el sistema de reservas y muestra el avance en vivo." },
      { title: "Análisis", text: "Presenta tarifas y reglas en un editor con colores y búsqueda, listo para comparar." },
    ],
    technical: [
      { title: "Núcleo separado", text: "La lógica de negocio no conoce la interfaz. Eso permitió renovar toda la parte visual sin reescribir las reglas." },
      { title: "API local", text: "Un servicio en FastAPI corre en el equipo del usuario, protegido con un token por sesión, y transmite resultados por WebSocket." },
      { title: "Escritorio ligero", text: "Tauri usa el navegador del sistema operativo, así que el instalador pesa mucho menos que uno con navegador incluido." },
      { title: "Actualizaciones seguras", text: "Cada versión se verifica con su huella SHA-256. Si no coincide, no se instala." },
      { title: "Calidad", text: "Más de 200 pruebas automatizadas y un modo de demostración que funciona sin conexión a los sistemas reales." },
    ],
    stack: ["React", "TypeScript", "Vite", "Tauri", "Python", "FastAPI", "WebSocket", "SOAP", "DB2 for i"],
    diagram: {
      rows: [
        [{ id: "app", label: "App de escritorio" }],
        [{ id: "api", label: "API local", key: true }],
        [
          { id: "db", label: "Datos del boleto" },
          { id: "res", label: "Tarifas y reglas" },
        ],
      ],
      edges: [["app", "api"], ["api", "db"], ["api", "res"]],
      alt: "La app de escritorio usa una API local que lee los datos del boleto y consulta tarifas y reglas en el sistema de reservas.",
      caption: "La API local arma las consultas a partir del boleto.",
    },
  },
  {
    id: "nutricion",
    title: "Acompañamiento nutricional con coach y comunidad",
    tagline: "Registro diario, recordatorios y seguimiento en una app instalable",
    status: "Proyecto propio, en entorno de desarrollo",
    problem:
      "Sostener un cambio de alimentación es difícil sin registro, recordatorios ni alguien que acompañe. Y el coach necesita ver el avance de todo su grupo sin pedirlo por mensaje.",
    role: "Diseñé y desarrollé la aplicación web, las funciones en la nube, el modelo de datos y el despliegue.",
    process: [
      { title: "Ingreso", text: "El participante entra con su correo o con Google." },
      { title: "Registro diario", text: "Anota comidas, agua y peso, con foto opcional." },
      { title: "Avance", text: "La app calcula rachas, evolución, meta de agua y logros." },
      { title: "Acompañamiento", text: "El coach revisa el historial y envía recomendaciones y mensajes." },
      { title: "Recordatorios", text: "Los avisos llegan al celular en horarios definidos, aunque la app esté cerrada." },
    ],
    technical: [
      { title: "Serverless", text: "Una función Lambda por acción: cada una se despliega, escala y falla de forma independiente." },
      { title: "Identidad", text: "Cognito une en una sola cuenta el acceso con contraseña y con Google. El usuario se toma del token, no de la petición." },
      { title: "Avisos programados", text: "EventBridge dispara los envíos por Web Push, y los dispositivos que ya no existen se eliminan solos." },
      { title: "Métricas", text: "Rachas y logros se calculan con funciones puras en el navegador, sin costo de servidor." },
      { title: "Archivos", text: "Las fotos se guardan en un almacenamiento privado y suben con enlaces temporales." },
    ],
    stack: ["Next.js", "React", "MUI", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "EventBridge", "S3", "Web Push", "Jest"],
    diagram: {
      rows: [
        [{ id: "app", label: "App web instalable" }],
        [{ id: "api", label: "Funciones Lambda" }],
        [
          { id: "db", label: "DynamoDB" },
          { id: "ev", label: "Recordatorios", key: true },
        ],
      ],
      edges: [["app", "api"], ["api", "db"], ["api", "ev"]],
      alt: "La app web instalable llama a funciones Lambda, que guardan en DynamoDB y envían recordatorios programados.",
      caption: "EventBridge dispara los avisos en horarios fijos.",
    },
  },
];
