/**
 * Central image map.
 *
 * The original Lovable-hosted assets (`/__l5e/assets-v1/...`) are no longer
 * served, so every entry points at a local, versioned asset in `public/`.
 * Keep the keys stable — pages and content modules import from here.
 */
export const siteAssets = {
  logo: "/brand/kanprokagno-mark.svg",
  logoMark: "/brand/kanprokagno-mark.svg",
  logoFull: "/brand/kanprokagno-logo.svg",
  iotHero: "/images/iot-hero.jpg",
  droneHero: "/images/drone-hero.jpg",
  conceptService: "/images/concept-service.jpg",
  nearshoreService: "/images/nearshore-service.jpg",
  learningService: "/images/learning-service.jpg",
  designService: "/images/design-service.jpg",
  iotTraining: "/images/iot-training.jpg",
  droneTraining: "/images/drone-training.jpg",
  roboticsTraining: "/images/robotics-training.jpg",
  cyberTraining: "/images/cyber-training.jpg",
  developmentTraining: "/images/development-training.jpg",
  leafBoard: "/images/leaf-board.png",
  team: "/images/team.jpg",
} as const;
