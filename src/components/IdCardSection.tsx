import { motion } from "framer-motion";
import { Check } from "lucide-react";
import idImg from "@/assets/id-card.jpeg";

const perks = [
  "Unique QR — verify access in seconds",
  "Works offline at partner clinics & campuses",
  "Linked digital wallet for benefits & subsidies",
  "Tamper-proof with secure biometric backup",
];

export function IdCardSection() {
  return (
    <section id="idcard" className="py-24 px-6 bg-card-gradient">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 bg-brand-glow/30 blur-3xl rounded-full" />
          <img
            src={idImg}
            alt="EvolveGit digital ID card with QR code"
            width={800}
            height={800}
            loading="lazy"
            className="relative w-full max-w-90 mx-auto rounded-3xl shadow-glow"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-brand">
            The EvolveGit ID
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            One card. <span className="text-gradient">Endless access.</span>
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            A single, secure identity that connects members to every service in
            the EvolveGit network — from classrooms to clinics to emergency
            response.
          </p>
          <ul className="mt-8 space-y-4">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 w-6 h-6 rounded-full bg-hero-gradient grid place-items-center text-brand-foreground shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </span>
                <span className="text-foreground">{p}</span>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-10 inline-flex h-12 items-center rounded-full bg-hero-gradient text-brand-foreground px-7 font-semibold shadow-soft hover:shadow-glow transition-shadow"
          >
            Request your ID
          </a>
        </motion.div>
      </div>
    </section>
  );
}
