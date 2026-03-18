import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "@/data/projects";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative" style={{ background: "var(--gradient-hero)" }}>
      <div className="text-center px-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="text-6xl mb-6 animate-float"
        >
          👋
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4"
        >
          Hey, I'm <span className="text-primary">Shalini Pandey</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg sm:text-xl text-body font-body max-w-md mx-auto mb-8"
        >
          A fresher software developer who loves building clean, user-friendly web apps. Currently seeking my first opportunity!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-body hover:text-primary">
            <Github size={20} />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-body hover:text-primary">
            <Linkedin size={20} />
          </a>
          <a href={socialLinks.email} className="p-3 rounded-full bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-body hover:text-primary">
            <Mail size={20} />
          </a>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          className="text-muted-foreground hover:text-primary transition-colors animate-bounce"
        >
          <ArrowDown size={24} />
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
