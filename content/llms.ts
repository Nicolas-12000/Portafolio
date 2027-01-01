import { profile } from "./profile";

// Texto de /llms.txt (formato: llmstxt.org). Corto a propósito: cada línea enlaza a su prueba y el detalle vive allá.
// Los enlaces que empiezan por "/" se vuelven absolutos en src/lib/llms.ts.
const { email, links } = profile;

export const llmsSummary = `Ingeniero de software en Colombia, con foco en backend, nube y seguridad. Construye sistemas que se mantienen en pie incluso en su peor día. (Software engineer in Colombia. English version below.)`;

export const llmsBody = {
  es: `## Pruebas de su trabajo
- [Cfarma](/casos/cfarma): construyó solo y desde cero el módulo de una central de mezclas intravenosas que atiende hospitales. Está en producción desde noviembre de 2026.
- [M.A.T.I.A.S.](/casos/matias): app de entrenamiento que funciona sin señal, en producción en AWS.
- [Decisiones de arquitectura de M.A.T.I.A.S.](https://github.com/Nicolas-12000/matias/tree/main/docs/adr): 16, cada una con su contexto, alternativas y consecuencias.
- [Pruebas de seguridad de la API de M.A.T.I.A.S.](https://github.com/Nicolas-12000/matias/blob/main/.github/workflows/api-security.yml): cada día prueba el contrato con datos inesperados, la analiza con ZAP y mide la carga con 5 usuarios y un cliente abusivo (ninguna petición normal puede fallar y el p95 debe quedar bajo 300 ms).
- [Nítida](/casos/nitida): software para talleres de motos. En un equipo de 2, hizo todo el backend.
- [Modelo de amenazas de Nítida](https://github.com/Nicolas-12000/Nitida/blob/main/docs/amenazas.md): STRIDE, con los controles que existen y lo que falta.
- [Revisiones automáticas de Nítida](https://github.com/Nicolas-12000/Nitida/blob/main/.github/workflows/ci.yml): secretos, dependencias, imagen, pruebas de mutación y análisis pasivo con ZAP.
- [PILO](/casos/pilo): gestión de trámites donde la IA sugiere y el servidor decide con reglas verificables.
- [Despliegue de PILO en AWS](https://github.com/Nicolas-12000/Pilo/blob/main/.github/workflows/deploy-aws.yml): con OIDC, sin llaves guardadas.
- [DSCOPS](/casos/dscops): compilador que aplica 10 reglas de seguridad. En un equipo de 3, hizo el plan desde cero, diseñó los generadores y su backend, y guió su construcción y sus pruebas.
- [Todos los proyectos](/proyectos)

## Dónde encaja
En equipos de backend, full stack, nube o DevSecOps, y en proyectos a la medida como sistemas internos que reemplazan hojas de Excel, APIs y despliegues en AWS. Trabaja en remoto desde Pasto, Colombia (UTC-5), para Colombia y otros países. Español nativo e inglés B2.
- [Trayectoria, formación y habilidades](/resume.json)

## Contacto
- [Correo](mailto:${email})
- [LinkedIn](${links.linkedin})
- [GitHub](${links.github})`,
  en: `## Proof of his work
- [Cfarma](/en/casos/cfarma): built, alone and from scratch, the module for an IV admixture center that serves hospitals. In production since November 2026.
- [M.A.T.I.A.S.](/en/casos/matias): a training app that works without signal, in production on AWS.
- [M.A.T.I.A.S. architecture decisions](https://github.com/Nicolas-12000/matias/tree/main/docs/adr): 16, each with its context, alternatives and consequences.
- [M.A.T.I.A.S. API security tests](https://github.com/Nicolas-12000/matias/blob/main/.github/workflows/api-security.yml): every day it fuzzes the contract, scans the API with ZAP and runs a load test with 5 users and an abusive client (no regular request may fail and p95 must stay under 300 ms).
- [Nítida](/en/casos/nitida): software for motorcycle repair shops. On a team of 2, he built the entire backend.
- [Nítida threat model](https://github.com/Nicolas-12000/Nitida/blob/main/docs/amenazas.md): STRIDE, with the controls in place and what is still missing (in Spanish).
- [Nítida automated checks](https://github.com/Nicolas-12000/Nitida/blob/main/.github/workflows/ci.yml): secrets, dependencies, image, mutation testing and a passive ZAP scan.
- [PILO](/en/casos/pilo): paperwork management where AI suggests and the server decides with verifiable rules.
- [PILO deployment to AWS](https://github.com/Nicolas-12000/Pilo/blob/main/.github/workflows/deploy-aws.yml): through OIDC, with no stored keys.
- [DSCOPS](/en/casos/dscops): a compiler that enforces 10 security rules. On a team of 3, he planned it from scratch, designed the generators and their backend, and guided its construction and testing.
- [All projects](/en/proyectos)

## Where he fits
On backend, full stack, cloud or DevSecOps teams, and on custom projects such as internal systems that replace Excel spreadsheets, APIs and AWS deployments. He works remotely from Pasto, Colombia (UTC-5), for Colombia and other countries. Native Spanish and B2 English.
- [Background, education and skills](/resume.en.json)

## Contact
- [Email](mailto:${email})
- [LinkedIn](${links.linkedin})
- [GitHub](${links.github})`,
};
