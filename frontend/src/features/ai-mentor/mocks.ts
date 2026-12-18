// MOCK data for the POC landing page. Replaced by API calls in a later spec.
import type { PracticeScenario } from "@/features/ai-mentor/types";
import { images } from "@/shared/images";

export const featuredScenarios: PracticeScenario[] = [
  {
    id: "restaurant",
    title: "Ordering in a Restaurant",
    description: "Practica tu inglés en situaciones reales de un restaurante.",
    imageUrl: images.scenarios.restaurant,
    mode: "simulation",
  },
  {
    id: "hospital",
    title: "At the Hospital",
    description: "Comunica tus ideas en un contexto médico profesional.",
    imageUrl: images.scenarios.hospital,
    mode: "coach",
  },
];
