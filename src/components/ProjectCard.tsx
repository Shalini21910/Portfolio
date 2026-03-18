import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/data/projects";

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-lg p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 flex flex-col"
    >
      <div className="text-5xl mb-4">{project.image}</div>
      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      <p className="text-body font-body text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-pill-bg text-pill-text">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-body hover:text-primary transition-colors font-medium">
          <Github size={16} /> Code
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm text-body hover:text-primary transition-colors font-medium">
            <ExternalLink size={16} /> Live
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
