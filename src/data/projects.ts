export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Task Tracker App",
    description: "A full-stack task management app with drag-and-drop, filters, and real-time updates. Built to learn React state management.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    github: "#",
    live: "#",
    image: "📋",
  },
  {
    id: 2,
    title: "Weather Dashboard",
    description: "A responsive weather app fetching live data from OpenWeather API with beautiful animated icons and 5-day forecasts.",
    tags: ["React", "REST API", "CSS"],
    github: "#",
    image: "🌤️",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "This very site! A clean, animated portfolio built with React, Tailwind CSS, and Framer Motion.",
    tags: ["React", "Tailwind", "Framer Motion"],
    github: "#",
    live: "#",
    image: "🌐",
  },
  {
    id: 4,
    title: "Chat Application",
    description: "A real-time messaging app with rooms and typing indicators. Great project for learning WebSockets.",
    tags: ["Node.js", "Socket.io", "React"],
    github: "#",
    image: "💬",
  },
];

export const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS",
  "Node.js", "Git", "GitHub", "REST APIs", "Python", "SQL",
  "Figma", "VS Code", "Problem Solving", "DSA",
];

export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  email: "mailto:hello@example.com",
};
