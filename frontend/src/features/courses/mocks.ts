// MOCK data for the POC landing page. Replaced by API calls in a later spec.
import type { Provider } from "@/features/courses/types";
import { images } from "@/shared/images";

export const myProviders: Provider[] = [
  {
    id: "datapulse",
    name: "DataPulse",
    tagline: "Cursos en línea para tu crecimiento",
    logoUrl: images.logos.datapulse,
    courses: [
      {
        id: "data-analysis-python",
        title: "Análisis de Datos con Python",
        providerName: "DataPulse",
        hours: 20,
        level: "Nivel Intermedio",
        progress: 60,
        coverUrl: images.courses.dataAnalysisPython,
      },
      {
        id: "machine-learning",
        title: "Machine Learning desde Cero",
        providerName: "DataPulse",
        hours: 24,
        level: "Nivel Intermedio",
        progress: 0,
        coverUrl: images.courses.machineLearning,
      },
    ],
  },
  {
    id: "anahuac",
    name: "Anáhuac",
    tagline: "Formación académica y profesional",
    logoUrl: images.logos.anahuac,
    courses: [
      {
        id: "business-analytics",
        title: "Business Analytics",
        providerName: "Anáhuac",
        hours: 30,
        level: "Nivel Básico",
        progress: 40,
        coverUrl: images.courses.businessAnalytics,
      },
    ],
  },
];

// Sidebar "Más espacios".
export const learningSpaces = [
  { id: "datapulse", name: "DataPulse", logoUrl: images.logos.datapulse },
  { id: "anahuac", name: "Anáhuac", logoUrl: images.logos.anahuac },
  { id: "itesm", name: "ITESM", logoUrl: images.logos.itesm },
  { id: "unam", name: "UNAM", logoUrl: images.logos.unam },
];

export const learningStats = {
  totalCourses: 6,
  certificates: 2,
  learningHours: 48,
};
