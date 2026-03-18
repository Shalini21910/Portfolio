import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-body font-body mb-8 max-w-md mx-auto">
            I'm actively looking for opportunities. If you'd like to chat, feel free to reach out!
          </p>
          <a
            href="shalinipandey2191@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-display font-semibold text-lg shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
          >
            <Mail size={20} />
            Say Hello
            <Send size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
