import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaTools,
  FaDatabase,
  FaRobot,
  FaRocket,
  FaDownload,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";


import profileImg from "../assets/profile.jpg";
import profileImg1 from "../assets/profileImg1.avif";
import profileImg2 from "../assets/profileImg2.avif";
import profileImg3 from "../assets/profileImg3.avif";
import projectImg2 from "../assets/project2.avif";
import projectImg4 from "../assets/project4.avif";
import weatherImg3 from "../assets/weather-3.jpg";
import pinghrPreview from "../assets/pinghr-preview.jpg";
import urbanstayzPreview from "../assets/urbanstayz-preview.jpg";
import { SiGmail } from "react-icons/si";
// import projectImg1 from "../assets/project1.avif";
// import projectImg3 from "../assets/project3.avif";
// import projectImg5 from "../assets/project5.avif";
// import projectImg6 from "../assets/project6.avif";
// import weatherImg1 from "../assets/weather-1.avif";
// import weatherImg2 from "../assets/weather-2.jpg";

export const assets = {
  profileImg,
  profileImg1,
  profileImg2,
  profileImg3,
};

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description:
      "I love creating unique solutions to complex problems with cutting-edge technologies.",
    color: "text-purple",
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description:
      "Beautiful design and user experience are at the heart of everything I create.",
    color: "text-pink",
  },
  {
    icon: FaCode,
    title: "Clean Code",
    description:
      "I write maintainable, efficient code following best practices and modern patterns.",
    color: "text-blue",
  },
  {
    icon: FaRocket,
    title: "Performance Driven",
    description:
      "I focus on building fast, optimized applications that deliver smooth user experiences.",
    color: "text-green",
  },
];

export const skills = [
  {
    title: "Frontend Development",
    icon: FaReact,
    description:
      "Building responsive, accessible, and high-performance user interfaces with modern React ecosystems.",
    tags: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6)",
      "Tailwind CSS",
      "Redux Toolkit",
    ],
  },
  {
    title: "Backend & Database",
    icon: FaServer,
    description:
      "Architecting RESTful APIs, authentication flows, and scalable databases for full-stack web apps.",
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "REST APIs",
      "JWT & OAuth",
    ],
  },
  {
    title: "AI & Productivity Tools",
    icon: FaRobot,
    description:
      "Leveraging AI models and agentic coding tools to accelerate delivery, automation, and code quality.",
    tags: [
      "ChatGPT",
      "Claude",
      "Cursor",
      "Antigravity",
      "Gemini AI",
      "Prompt Eng.",
    ],
  },
  {
    title: "Dev Tools & Workflow",
    icon: FaTools,
    description:
      "Tools and engineering practices used to design, test, lint, and ship maintainable production code.",
    tags: [
      "Git",
      "GitHub",
      "SonarQube",
      "Figma",
      "ESLint",
    ],
  },
];

export const projects = [
  {
    title: "UrbanStayz - Mordern Living",
    description:
      "A modern PG discovery platform enabling users to find affordable accommodations with a clean, responsive UI and optimized browsing experience.",
    image: urbanstayzPreview,
    tech: [
      "React.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "Axios",
      "React Router",
      "Framer Motion",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini AI",
    ],
    demo: "https://urbanstayz-gray.vercel.app/",
    code: "https://github.com/deepakguptabvp/UrbanStayz-Frontend",
  },

  {
    title: "PingHR - Automated HR Outreach",
    description:
      "A full-stack job application automation platform for bulk individual recruiter emails with Gmail API / OAuth 2.0, auto-attached resumes, 30-day duplicate prevention, and real-time MongoDB analytics.",
    image: pinghrPreview,
    tech: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gmail API",
      "OAuth 2.0",
      "JWT",
      "Multer",
    ],
    demo: "https://pinghr-web.vercel.app/",
    code: "https://github.com/deepakguptabvp/PingHr/tree/main/phase2-web",
  },

  {
    title: "TuneMasters - Academy",
    description:
      "An interactive music learning platform built with modern UI and smooth animations, delivering an engaging and scalable user experience.",
    image: "https://calarts.edu/sites/default/files/2024-11/music.jpg",
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Simplex Noise"],
    demo: "https://tune-masters-academy.vercel.app/",
    code: "https://github.com/deepakguptabvp/TuneMasters-Academy",
  },

  {
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio showcasing projects and skills with clean UI, smooth animations, and optimized performance.",
    image: projectImg4,
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "React Router", "React Icons", "JavaScript"],
    demo: "https://portfolio-deepak-gupta.vercel.app/",
    code: "https://github.com/deepakguptabvp/portfolio",
  },

  // {
  //   title: "Hunting - Coder Blog Website",
  //   description:
  //     "A responsive tech blog platform featuring dynamic content, fast performance, and a user-friendly reading experience.",
  //   image:
  //     "https://bloggerspassion.com/wp-content/uploads/2019/12/best-programming-blogs.webp",
  //   tech: ["Next.js", "Tailwind CSS", "JavaScript"],
  //   demo: "https://huntingcoder-delta.vercel.app/",
  //   code: "https://github.com/deepakguptabvp/huntingcoder",
  // },

  {
    title: "FocusBoard - Task Management",
    description:
      "A modern productivity workspace featuring multi-view boards (List & Grid), dynamic subtask checklists with confetti celebrations, priority filters, and persistent task analytics.",
    image: projectImg2,
    tech: ["React.js", "Vite", "Tailwind CSS", "React Router", "React Icons", "Canvas Confetti", "JavaScript"],
    demo: "https://focus-board-deepak.vercel.app/",
    code: "https://github.com/deepakguptabvp/focus-board",
  },

  {
    title: "SkyCast - Weather Forecast App",
    description:
      "A dynamic weather dashboard featuring 5-day & 24-hr forecasts, live Air Quality Index (AQI), voice search, animated sun-arc tracking, and ambient weather soundscapes.",
    image: weatherImg3,
    tech: ["Next.js", "Tailwind CSS", "OpenWeather API", "Web Audio API", "Web Speech API"],
    demo: "https://skycast-app-beige.vercel.app/",
    code: "https://github.com/deepakguptabvp/skycast-app",
  },
];


export const workData = [
  {
    role: "Frontend Developer",
    company: "Cetpa Infotech Pvt. Ltd.",
    duration: "Apr 2026 - Present",
    description:
      "Contributing to an enterprise HRMS platform for DFCCIL built on a Micro Frontend architecture with separate Redux stores and CI/CD pipelines. Developing React.js and TypeScript features across multiple business modules —digitizing manual workflows for 5,000+ active users. Designing role-based approval dashboards and dynamic validated forms using React Hook Form, Zod, Redux Toolkit, and Axios, while standardizing reusable Shadcn UI and Tailwind CSS components to pass SonarQube quality gates.",
    techStack: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Shadcn UI",
      "TypeScript",
      "React.js",
      "Micro Frontends",
      "Redux Toolkit",
      "Zod",
      "REST APIs",
      "Axios",
      "React Hook Form",
      "SonarQube",
      "Git",
      "Azure DevOps",
    ],
  },
  {
    role: "Software Engineer - Frontend Developer",
    company: "Big Brand Bucket Pvt. Ltd.",
    duration: "Apr 2024 - Nov 2025",
    description:
      "Led frontend development for three concurrent client-facing web applications using React.js and Next.js, translating evolving Figma designs into pixel-perfect, responsive UIs. Built dynamic routing, advanced search, custom filtering, and reusable components while optimizing rendering to achieve a 100/100 Lighthouse Performance score and LCP under 2.5s.",
    techStack: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Redux",
      "REST APIs",
      "Figma",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Git",
      "Framer Motion",
    ],
  },
  {
    role: "Jr. Software Engineer",
    company: "Cognizant, Noida (Hybrid)",
    duration: "Aug 2022 - Feb 2024",
    description:
      "Developed and maintained full-stack and frontend web applications with a focus on responsive UI development, reusable components, REST API integration, debugging, and performance optimization. Worked closely with cross-functional teams using React.js, Angular, TypeScript, Java, and Spring Boot to deliver scalable, user-centric solutions.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Angular",
      "Material UI",
      "Java",
      "Spring Boot",
      "REST APIs",
      "MongoDB",
      "MySQL",
      "Git",
      "GitLab",
    ],
  },
];

export const mediaLinks = [
  {
    title: "GitHub",
    icon: FaGithub,
    link: "https://github.com/deepakguptabvp",
  },
  {
    title: "LinkedIn",
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/deepakgupta1597/",
  },
  // {
  //   title: "Gmail",
  //   icon: SiGmail ,
  //   link: "deepakgupta.150743@gmail.com",
  // },
  {
    title: "Resume Download",
    icon: FaDownload,
    link: "/Deepak-Gupta-Frontend-Developer.pdf",
  },
];
