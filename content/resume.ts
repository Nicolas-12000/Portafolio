// Trayectoria para resume.json. Fechas y cargos iguales a los CV de public/cv.
type L = { es: string; en: string };
type LList = { es: string[]; en: string[] };

export const resume = {
  location: { city: "Pasto", region: "Nariño", countryCode: "CO" },
  work: [
    {
      name: { es: "Cfarma", en: "Cfarma" },
      position: {
        es: "Desarrollador de software full stack",
        en: "Full Stack Software Developer",
      },
      startDate: "2026-08",
      highlights: {
        es: [
          "Construyó solo y desde cero el módulo que gestiona la preparación y la trazabilidad de las mezclas intravenosas, que antes se llevaba en Excel.",
          "Modeló la base de datos en MySQL con TypeORM, hizo la API REST en NestJS y la interfaz en React.",
          "Está en producción desde noviembre de 2026, y capacitó a 5 integrantes de la central para usarlo.",
        ],
        en: [
          "Built, alone and from scratch, the module that manages the preparation and traceability of IV admixtures, previously tracked in Excel.",
          "Modeled the MySQL database with TypeORM, built the REST API in NestJS and the front end in React.",
          "It has been in production since November 2026, and he trained 5 members of the center’s staff to use it.",
        ],
      },
    },
    {
      name: {
        es: "Universidad Cooperativa de Colombia",
        en: "Universidad Cooperativa de Colombia",
      },
      position: {
        es: "Monitor académico y técnico, Facultad de Ingeniería",
        en: "Teaching and Technical Assistant, School of Engineering",
      },
      startDate: "2025-02",
      endDate: "2025-08",
      highlights: {
        es: [
          "Asesoró a otros estudiantes en programación orientada a objetos.",
          "Colaboró en una plataforma de asistencia con QR para más de 200 personas.",
        ],
        en: [
          "Tutored other students in object-oriented programming.",
          "Helped build a QR attendance platform used by over 200 people.",
        ],
      },
    },
  ] satisfies {
    name: L;
    position: L;
    startDate: string;
    endDate?: string;
    highlights: LList;
  }[],
  education: [
    {
      institution: "Universidad Cooperativa de Colombia",
      area: { es: "Ingeniería de Software", en: "Software Engineering" },
      studyType: { es: "Pregrado", en: "Undergraduate program" },
      startDate: "2023-08",
      endDate: "2027-06",
    },
    {
      institution: "Universidad Cooperativa de Colombia",
      area: { es: "Arquitectura de Software", en: "Software Architecture" },
      studyType: { es: "Diplomado", en: "Diploma course" },
      startDate: "2026-09",
      endDate: "2026-12",
      courses: {
        es: [
          "Microservicios",
          "Arquitectura hexagonal",
          "Modelo C4",
          "Diseño en AWS",
        ],
        en: [
          "Microservices",
          "Hexagonal architecture",
          "C4 model",
          "AWS design",
        ],
      },
    },
  ] satisfies {
    institution: string;
    area: L;
    studyType: L;
    startDate: string;
    endDate: string;
    courses?: LList;
  }[],
  skills: [
    {
      name: { es: "Lenguajes", en: "Programming" },
      keywords: {
        es: ["Java", "Python", "TypeScript", "SQL"],
        en: ["Java", "Python", "TypeScript", "SQL"],
      },
    },
    {
      name: { es: "Desarrollo", en: "Development" },
      keywords: {
        es: [
          "Spring Boot",
          "NestJS",
          "FastAPI",
          "React",
          "APIs REST",
          "Microservicios",
          "PostgreSQL",
          "MySQL",
        ],
        en: [
          "Spring Boot",
          "NestJS",
          "FastAPI",
          "React",
          "REST APIs",
          "Microservices",
          "PostgreSQL",
          "MySQL",
        ],
      },
    },
    {
      name: { es: "Nube y DevOps", en: "Cloud and DevOps" },
      keywords: {
        es: ["AWS", "Terraform", "Docker", "GitHub Actions"],
        en: ["AWS", "Terraform", "Docker", "GitHub Actions"],
      },
    },
    {
      name: { es: "Seguridad", en: "Security" },
      keywords: {
        es: [
          "Modelado de amenazas",
          "Revisión de vulnerabilidades",
          "Análisis automático en CI (SAST, DAST y secretos)",
        ],
        en: [
          "Threat modeling",
          "Vulnerability review",
          "Automated CI scanning (SAST, DAST and secrets)",
        ],
      },
    },
  ] satisfies { name: L; keywords: LList }[],
  languages: [
    {
      language: { es: "Español", en: "Spanish" },
      fluency: { es: "Nativo", en: "Native" },
    },
    {
      language: { es: "Inglés", en: "English" },
      fluency: { es: "B2", en: "B2" },
    },
  ] satisfies { language: L; fluency: L }[],
};
