import { motion } from "framer-motion";

export default function Section({ id, title, children }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-6xl px-6 py-16"
    >
      <h2 className="mb-8 text-3xl font-bold text-brand-secondary">{title}</h2>
      {children}
    </motion.section>
  );
}
