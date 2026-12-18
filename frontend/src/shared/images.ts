// Static images live in frontend/public/images/ and are served from /images/.
// Drop a file with the expected name and refresh: it renders. Until then, each
// spot shows a placeholder (see SmartImage).
export const images = {
  logos: {
    datapulse: "/images/logos/datapulse.png",
    anahuac: "/images/logos/anahuac.png",
    itesm: "/images/logos/itesm.png",
    unam: "/images/logos/unam.png",
  },
  courses: {
    dataAnalysisPython: "/images/courses/data-analysis-python.png",
    machineLearning: "/images/courses/machine-learning.png",
    businessAnalytics: "/images/courses/business-analytics.png",
  },
  scenarios: {
    restaurant: "/images/scenarios/restaurant.jpg",
    hospital: "/images/scenarios/hospital.png",
  },
  users: {
    avatar: "/images/users/avatar.jpg",
  },
} as const;
