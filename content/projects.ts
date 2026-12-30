// Proyectos menores para /proyectos. Si uno crece, se promueve a caso.
type L = { es: string; en: string };

export type Project = {
  slug: string;
  name: string;
  year: number;
  /** Qué hice yo. `team` solo si hubo equipo (personas en total). */
  role: L;
  team?: number;
  stack: string[];
  oneLiner: L;
  points: { es: string[]; en: string[] };
  links: { repo?: string; demo?: string };
};

const fullBuild: L = { es: "Desarrollo completo", en: "Built end to end" };

export const projects: Project[] = [
  {
    slug: "volty",
    name: "Volty",
    year: 2026,
    role: fullBuild,
    stack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "AWS Lambda"],
    oneLiner: {
      es: "Planea cuándo cargar tus equipos según el precio real de la energía.",
      en: "Plans when to charge your devices based on the real price of energy.",
    },
    points: {
      es: [
        "La IA solo traduce lo que pides a restricciones. El horario lo calcula un optimizador lineal, reproducible y auditable.",
        "Datos reales del mercado DE-LU en intervalos de 15 minutos.",
        "Compara el costo del plan contra cargar de inmediato y contra repartir uniforme.",
      ],
      en: [
        "The AI only turns your request into constraints. A linear optimizer computes the schedule, reproducible and auditable.",
        "Real DE-LU market data in 15-minute intervals.",
        "Compares the plan’s cost against charging right away and against spreading evenly.",
      ],
    },
    links: { repo: "https://github.com/Nicolas-12000/Volty" },
  },
  {
    slug: "arepa",
    name: "A.R.E.P.A.",
    year: 2026,
    role: fullBuild,
    stack: ["Python", "scikit-learn", "FastAPI", "Next.js", "PostgreSQL"],
    oneLiner: {
      es: "Regresión lineal en tres dominios con pipeline reproducible, API y una interfaz para probar cada modelo.",
      en: "Linear regression across three domains with a reproducible pipeline, an API and a UI to try each model.",
    },
    points: {
      es: [
        "Sigue CRISP-DM de punta a punta (dólar, glucosa y energía).",
        "Funciona con API o en modo local, con la predicción corriendo en el navegador.",
        "Modelos y figuras viajan en el repo, con pruebas y estilo en GitHub Actions.",
      ],
      en: [
        "Follows CRISP-DM end to end (dollar rate, glucose and energy).",
        "Works with the API or in local mode, with predictions running in the browser.",
        "Models and figures ship with the repo, with tests and linting in GitHub Actions.",
      ],
    },
    links: {
      repo: "https://github.com/Nicolas-12000/A.R.E.P.A",
      demo: "https://a-r-e-p-a.vercel.app",
    },
  },
  {
    slug: "ecos",
    name: "ECOS",
    year: 2026,
    role: { es: "Líder, RAG y datos", en: "Lead, RAG and data" },
    team: 4,
    stack: ["Python", "FastAPI", "Spark", "Next.js", "PostgreSQL", "Docker"],
    oneLiner: {
      es: "Alerta temprana de dengue, malaria, zika y chikungunya con 2 a 4 semanas de margen.",
      en: "Early warning for dengue, malaria, zika and chikungunya, 2 to 4 weeks ahead.",
    },
    points: {
      es: [
        "Lideré el equipo en la competencia Datos al Ecosistema 2026. Construí el RAG del asistente y ayudé con la limpieza de datos.",
        "Pipeline en Spark con datos abiertos de Sivigila e IDEAM y modelos explicables.",
        "Panel web con un asistente de IA que responde con base en protocolos nacionales.",
      ],
      en: [
        "I led the team in the Datos al Ecosistema 2026 competition. I built the assistant’s RAG and helped clean the data.",
        "A Spark pipeline over open data from Sivigila and IDEAM, with explainable models.",
        "A web dashboard with an AI assistant grounded in national health protocols.",
      ],
    },
    links: { repo: "https://github.com/Nicolas-12000/ECOS" },
  },
  {
    slug: "ledger",
    name: "Ledger Platform",
    year: 2026,
    role: {
      es: "Coordinación y despliegue",
      en: "Coordination and deployment",
    },
    stack: [
      "Node.js",
      "Kafka",
      "RabbitMQ",
      "Docker",
      "AWS EC2",
      "GitHub Actions",
    ],
    oneLiner: {
      es: "Transferencias bancarias con CQRS y Event Sourcing sobre AWS, con detección de fraude.",
      en: "Bank transfers with CQRS and Event Sourcing on AWS, with fraud detection.",
    },
    points: {
      es: [
        "Coordiné el equipo y ayudé a desplegar todos los servicios en AWS (Kafka en EC2, servicios y RabbitMQ en Docker).",
        "Ocho servicios separados que se comunican por eventos y colas.",
        "Detecta fraude en vivo cuando alguien hace más de 3 transferencias en un minuto o mueve un monto superior a 10.000.",
      ],
      en: [
        "I coordinated the team and helped deploy every service on AWS (Kafka on EC2, services and RabbitMQ in Docker).",
        "Eight separate services that talk through events and queues.",
        "Flags fraud live when someone makes more than 3 transfers in a minute or moves an amount above 10,000.",
      ],
    },
    links: { repo: "https://github.com/dramirezdlp99/ejercicio-banco-p2p" },
  },
  {
    slug: "zignum",
    name: "Zignum",
    year: 2026,
    role: fullBuild,
    stack: [
      "AWS",
      "Cognito",
      "Lambda",
      "KMS",
      "Python",
      "React",
      "GitHub Actions",
    ],
    oneLiner: {
      es: "Expedientes clínicos serverless en AWS, cifrados con una llave que solo una función puede usar.",
      en: "Serverless clinical records on AWS, encrypted with a key only one function can use.",
    },
    points: {
      es: [
        "Llave KMS con deny explícito. Una descarga directa devuelve AccessDenied desde KMS, no desde S3.",
        "Dos pools de Cognito (médicos y pacientes) y claims inyectados antes de firmar el token.",
        "VPC endpoints en lugar de NAT Gateway, para ahorrar unos 32 dólares al mes.",
      ],
      en: [
        "A KMS key with an explicit deny. A direct download gets AccessDenied from KMS, not from S3.",
        "Two Cognito pools (doctors and patients) with claims injected before the token is signed.",
        "VPC endpoints instead of a NAT Gateway, saving about 32 dollars a month.",
      ],
    },
    links: { repo: "https://github.com/Nicolas-12000/Zignum" },
  },
  {
    slug: "rapidos",
    name: "Rapidos",
    year: 2026,
    role: { es: "Módulo de pedidos", en: "Orders module" },
    team: 5,
    stack: ["Java 21", "Spring Boot", "Spring Modulith", "PostgreSQL", "k6"],
    oneLiner: {
      es: "Plataforma de domicilios que no pierde pedidos en el pico de las 7 a las 9 p. m., construida con dos arquitecturas.",
      en: "A delivery platform that doesn’t lose orders during the 7 to 9 p.m. peak, built with two architectures.",
    },
    points: {
      es: [
        "La hicimos primero como monolito modular y después la pasamos a arquitectura hexagonal para comparar las dos sobre el mismo problema. Cada versión está en su rama (main y Hexagonal-Main).",
        "Cola persistente sobre PostgreSQL. Si la app cae, los eventos pendientes se reenvían al arrancar.",
        "Idempotencia por pedido, GPS aislado con frecuencia adaptable y prueba de carga con k6.",
      ],
      en: [
        "We first built it as a modular monolith and then moved it to a hexagonal architecture to compare both on the same problem. Each version lives in its own branch (main and Hexagonal-Main).",
        "A persistent queue on PostgreSQL. If the app goes down, pending events are resent on startup.",
        "Per-order idempotency, isolated GPS with an adaptive frequency and a k6 load test.",
      ],
    },
    links: { repo: "https://github.com/Nicolas-12000/Rapidos" },
  },
];
