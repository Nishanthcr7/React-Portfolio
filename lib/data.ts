import projectWeatherImg from "@/public/images/project-weather.png";
import projectFridgeToMealImg from "@/public/images/project-fridge-to-meal.png";
import projectChessImg from "@/public/images/project-chess.png";

export const EXPERIENCES = [
  {
    year: "Dec 2024 — Present",
    role: "Jr Software Engineer",
    company: "Ascent24 Technologies, Coimbatore",
    bullets: [
      "Developed and enhanced user-friendly interfaces for web applications using React and TypeScript, improving usability and performance.",
      "Built and maintained scalable backend services using Node.js and Express.",
      "Implemented efficient data fetching strategies using Redis caching to optimize performance and reduce API response times.",
      "Collaborated with cross-functional teams and conducted user testing to refine features and improve overall application experience.",
    ],
    highlights: [
      {
        name: "Dating Platform — Client, Provider & Admin Panel",
        desc: "Social dating platform with profile creation and content posting; role-based workflows for clients and providers; admin dashboard for user management, content moderation and analytics; Redis integrated for faster profile retrieval and scalability.",
      },
      {
        name: "Revisit Care — Pet Clinic Management",
        desc: "Built a pet-care clinic application using React, TypeScript and Node.js. Developed admin tools for staff and role management, staff workflows for pets, owners and bookings, and an OpenAI voice agent to answer incoming calls and place reminders.",
      },
      {
        name: "Rigel Track — Cab Booking Application",
        desc: "Contributed to frontend and backend, implementing booking workflows, real-time updates and user management features.",
      },
    ],
    tech: ["React", "TypeScript", "Node.js", "Express", "Redis", "Redux", "OpenAI"],
  },
  {
    year: "Feb 2024 — Nov 2024",
    role: "Jr Software Developer",
    company: "Kalpatharu Software Ltd, Coimbatore",
    bullets: [
      "Developed customized web templates for business analysis reports, improving user engagement and usability.",
      "Designed and implemented modern UI components for data visualization dashboards.",
      "Worked with C# and MS SQL Server for backend development and database management.",
    ],
    highlights: [],
    tech: ["C#", "MS SQL Server", "UI Components"],
  },
];

export const PROJECTS = [
  {
    title: "Weather App",
    glyph: "01",
    image: projectWeatherImg,
    desc: "Realtime weather forecast application — search any location and view live forecasts at a glance.",
    tech: ["React", "JavaScript", "Weather API", "CSS"],
  },
  {
    title: "Fridge to Meal",
    glyph: "02",
    image: projectFridgeToMealImg,
    desc: "A smart meal planner that turns the ingredients in your fridge into practical recipe ideas.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    title: "Chess App",
    glyph: "03",
    image: projectChessImg,
    desc: "An interactive online chess experience with a focused board, move history and game-ready controls.",
    tech: ["React", "TypeScript", "Node.js", "Socket.io"],
  },
];

export const SKILLS = [
  { name: "React", cat: "Frontend", level: 92 },
  { name: "Next.js", cat: "Frontend", level: 88 },
  { name: "TypeScript", cat: "Frontend", level: 85 },
  { name: "Python", cat: "Language", level: 75 },
  { name: "Tailwind CSS", cat: "Frontend", level: 90 },
  { name: "Material UI", cat: "Frontend", level: 80 },
  { name: "Node.js", cat: "Backend", level: 90 },
  { name: "Express", cat: "Backend", level: 88 },
  { name: "REST APIs", cat: "Backend", level: 87 },
  { name: "PostgreSQL", cat: "Database", level: 80 },
  { name: "MongoDB", cat: "Database", level: 88 },
  { name: "Redis", cat: "Database", level: 75 },
  { name: "Git", cat: "Tools", level: 90 },
];

export const TECH_STACK = [
  { name: "React", cat: "Frontend", icon: "⚛" },
  { name: "Next.js", cat: "Frontend", icon: "▲" },
  { name: "TypeScript", cat: "Language", icon: "TS" },
  { name: "Python", cat: "Language", icon: "Py" },
  { name: "Tailwind CSS", cat: "Styling", icon: "~" },
  { name: "Material UI", cat: "Styling", icon: "◐" },
  { name: "Node.js", cat: "Backend", icon: "⬡" },
  { name: "Express", cat: "Backend", icon: "⇢" },
  { name: "PostgreSQL", cat: "Database", icon: "⛁" },
  { name: "MongoDB", cat: "Database", icon: "🍃" },
  { name: "Redis", cat: "Database", icon: "◆" },
  { name: "GraphQL", cat: "API", icon: "GQL" },
  { name: "Drizzle ORM", cat: "Database", icon: "ORM" },
];
