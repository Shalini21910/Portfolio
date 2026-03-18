import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Me</h2>
          <div className="bg-card rounded-lg p-8 shadow-card">
            <p className="text-body font-body leading-relaxed mb-4">
              I'm a recent Computer Science graduate passionate about front-end development and creating
              intuitive user experiences. I love turning complex problems into simple, elegant solutions.
            </p>
            <p className="text-body font-body leading-relaxed mb-4">
              During my studies, I built several projects to sharpen my skills in React, TypeScript, and
              modern web technologies. I'm a fast learner who thrives in collaborative environments.
            </p>
            <p className="text-body font-body leading-relaxed">
              When I'm not coding, you'll find me exploring open-source projects, reading tech blogs,
              or sipping coffee while sketching UI ideas. ☕
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
