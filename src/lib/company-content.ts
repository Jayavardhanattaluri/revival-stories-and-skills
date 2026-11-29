import { siteAssets } from "@/lib/site-assets";

export const heroSlides = [
  {
    label: "Security",
    title: "Protect what matters. Build with confidence.",
    description:
      "KanProkagno Innovation offers security solutions that safeguard businesses through cybersecurity, secure data management, and industrial IoT integration.",
    image: siteAssets.security,
    imageAlt: "Digital security shield surrounded by connected circuit lines",
  },
  {
    label: "Internet of Things",
    title: "Connected systems. Better decisions.",
    description:
      "Real-time data collection and analysis help teams make informed decisions, automate work, and improve operational efficiency.",
    image: siteAssets.iotHero,
    imageAlt: "Connected technology systems representing Internet of Things solutions",
  },
  {
    label: "Drone solutions",
    title: "A clearer view from above.",
    description:
      "Drone services support aerial surveying, precision agriculture, and real-time monitoring with greater efficiency and accuracy.",
    image: siteAssets.droneHero,
    imageAlt: "A drone flying over an open landscape",
  },
];

export const companyPrinciples = [
  {
    title: "Vision",
    icon: "visibility",
    content:
      "To be a pioneer in technology and education, transforming technology into a strategic partner through open-ended solutions.",
  },
  {
    title: "Mission",
    icon: "work",
    content:
      "To deliver cost-effective, consistent, trustworthy, and customer-centric enterprise solutions through innovation and agility.",
  },
  {
    title: "Objective",
    icon: "trending_up",
    content:
      "Leverage recent IT technologies and efficient delivery strategies to create value for every stakeholder.",
  },
  {
    title: "KanProkagno",
    icon: "bolt",
    content:
      "An aggregator for enterprise services, harnessing emerging technology and collaboration to deliver better products.",
  },
];

export const strategyItems = [
  "Artificial Intelligence & Machine Learning",
  "Blockchain",
  "Business Analytics",
  "Cyber Security",
  "Data and Stream Analytics",
  "Data Science",
  "Deep Learning",
  "Drone Technology",
  "Finance Analytics",
  "Internet of Things",
  "Robotic Automation",
  "Robotics",
];

export const mottoMilestones = [
  { title: "Imagine", description: "We imagine the future and bring transformative solutions." },
  {
    title: "Ideate",
    description: "We shape ideas into efficient, scalable, flexible, and cost-effective solutions.",
  },
  { title: "Innovate", description: "We innovate with agility and emerging technology." },
  { title: "Implement", description: "We implement solutions that are robust, reliable, and practical." },
  { title: "Integrate", description: "We build solutions that are scalable and ready for what comes next." },
];

export const trainingHighlights = [
  {
    id: "iot",
    title: "INTERNET OF THINGS",
    subtitle: "Revolutionizing Connectivity",
    description:
      "IoT is transforming industries by connecting devices, systems, and data—from smart homes to industrial automation.",
    image: siteAssets.iotTraining,
    imageAlt: "Internet of Things learning program",
  },
  {
    id: "cybersecurity",
    title: "CYBERSECURITY",
    subtitle: "Protecting Digital Assets",
    description:
      "Learn how cybersecurity safeguards critical information, privacy, and data from evolving threats.",
    image: siteAssets.cyberTraining,
    imageAlt: "Cybersecurity learning program",
  },
  {
    id: "drones",
    title: "DRONES",
    subtitle: "Unmanned Aerial Innovations",
    description:
      "Explore how drones are changing agriculture, delivery, surveying, and monitoring through efficient automation.",
    image: siteAssets.droneTraining,
    imageAlt: "Drone technology learning program",
  },
  {
    id: "full-stack",
    title: "FULL-STACK DEVELOPMENT",
    subtitle: "End-to-End Web Solutions",
    description:
      "Understand the frontend and backend technologies behind modern, dynamic web applications.",
    image: siteAssets.developmentTraining,
    imageAlt: "Full-stack development learning program",
  },
];

export const serviceItems = [
  {
    title: "Theme of Concept (ToC)",
    content:
      "A clear roadmap is crucial for product success. Our Theme of Concept service creates clarity and precision from the start.",
    image: siteAssets.conceptService,
    imageAlt: "Planning a technology concept",
    icon: "📝",
  },
  {
    title: "Nearshore Outsourcing",
    content:
      "Scale operations efficiently by connecting with a global talent pool that integrates with your business needs.",
    image: siteAssets.nearshoreService,
    imageAlt: "A team collaborating on a project",
    icon: "🌐",
  },
  {
    title: "Product-Based Experiential Learning",
    content:
      "Build practical skills through hands-on learning designed for dynamic, product-driven environments.",
    image: siteAssets.learningService,
    imageAlt: "A learner working through a digital course",
    icon: "🧠",
  },
  {
    title: "Design, Develop, and Deploy (DDD)",
    content:
      "From concept to launch, our DDD service streamlines product development and delivers practical outcomes.",
    image: siteAssets.designService,
    imageAlt: "A product team planning a digital interface",
    icon: "🚀",
  },
];

export const teamMembers = [
  {
    name: "Kalpana Ponnekanti",
    role: "Founder",
    bio: "Leads strategic planning and business development.",
  },
  {
    name: "Dr. Krishna Prasad Ponnekenti",
    role: "CEO",
    bio: "Guides organizational leadership and business growth.",
  },
  {
    name: "Renu Gunturu",
    role: "Advisor",
    bio: "Advises on market analysis and business optimization.",
  },
  {
    name: "Attaluri Saida Rao",
    role: "Advisor",
    bio: "Provides guidance on operational excellence.",
  },
  {
    name: "V Durgeshwar Rao",
    role: "Developer",
    bio: "Builds software and technical solutions.",
  },
];

export const productCategories = ["All", "Electronics", "Fashion", "Home", "Sports"] as const;

export const productCatalog = Array.from({ length: 25 }, (_, index) => ({
  id: index + 1,
  name: `Product ${index + 1}`,
  category: productCategories[index % productCategories.length] ?? "Misc",
  price: (index + 1) * 10,
}));