import { motion } from "framer-motion";
import { Zap, Lock, Globe, Users } from "lucide-react";

const items = [
  {
    icon: Zap,
    title: "Instant activation",
    desc: "Sign up and start using services within minutes.",
  },
  {
    icon: Lock,
    title: "Bank-grade security",
    desc: "End-to-end encryption protects every interaction.",
  },
  {
    icon: Globe,
    title: "Nationwide network",
    desc: "Thousands of partner locations and growing.",
  },
  {
    icon: Users,
    title: "Family plans",
    desc: "Cover loved ones under one unified membership.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold tracking-tight text-center max-w-2xl mx-auto"
        >
          Built for the <span className="text-gradient">community</span>.
        </motion.h2>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-card border border-border text-center hover:border-brand transition-colors"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-secondary grid place-items-center text-brand">
                <it.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-bold">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
