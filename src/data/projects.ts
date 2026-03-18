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
    title: " AcroSphere (Alumni Website – A Digital Sphere Of Lifelong Bond)",
    description: "A web-based platform to connect alumni, students and college. Features include alumni profiles, job/event updates, networking & communication.",
    tags: ["MERN"],
    github: "#",
    live: "#",
    image: "📋",
  },
  {
    id: 2,
    title: "Movie Recommendation",
    description: "A website to suggest and get movie suggetions.",
    tags: ["HTML","Python", "FastAPI", "MySQL"],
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
];

export const skills = [
  "Java","Python","HTML", "CSS", "JavaScript", "TypeScript", "React", "Tailwind CSS",
  "Node.js", "Git", "GitHub", "Python", "SQL",
   "VS Code", "Problem Solving", "DSA",
];

export const socialLinks = {
  github: "https://github.com/Shalini21910",
  linkedin: "https://linkedin.com/in/shalini-pandey-691238324",
  email: "shalinipandey2191@gmail.com",
};
