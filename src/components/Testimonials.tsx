import { motion } from "framer-motion";
import { Star } from "lucide-react";

const items = [
  {
    name: "Aisha R.",
    role: "Student, Grade 11",
    quote:
      "The e-learning library helped me ace my exams and the SOS feature gave my parents peace of mind.",
  },
  {
    name: "Daniel K.",
    role: "Father of two",
    quote:
      "One card covers school fees and our family clinic visits. EvolveGit changed how we plan our month.",
  },
  {
    name: "Nisha P.",
    role: "Community Lead",
    quote:
      "Rolling EvolveGit out across our district was seamless. Members love how simple it feels.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-card-gradient">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-brand">
            Stories
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            Loved by members
          </h2>
        </motion.div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-card border border-border shadow-card-soft"
            >
              <div className="flex gap-0.5 text-brand">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-foreground leading-relaxed">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6">
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
