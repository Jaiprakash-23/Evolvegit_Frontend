import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  GraduationCap,
  HeartPulse,
  Siren,
  BookOpen,
  IdCard,
  Stethoscope,
  Brain,
  Cpu,
} from "lucide-react";
import heroImg from "@/assets/hero-student.jpg";

const orbitIcons = [
  { Icon: GraduationCap, angle: 0 },
  { Icon: HeartPulse, angle: 45 },
  { Icon: Siren, angle: 90 },
  { Icon: BookOpen, angle: 135 },
  { Icon: IdCard, angle: 180 },
  { Icon: Stethoscope, angle: 225 },
  { Icon: Brain, angle: 270 },
  { Icon: Cpu, angle: 315 },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-20 overflow-hidden bg-hero-gradient"
    >
      {/* animated blobs + grid */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-10 -left-32 w-105 h-105 bg-brand-glow/40 blur-3xl animate-blob pointer-events-none" />
      <div
        className="absolute bottom-0 -right-32 w-130 h-130 bg-white/15 blur-3xl animate-blob pointer-events-none"
        style={{ animationDelay: "-7s" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-brand-foreground"
        >
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/25 text-xs font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-glow opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-glow" />
            </span>
            <Sparkles className="w-3.5 h-3.5" /> AI-powered member services
          </motion.span>

          <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            Education &amp; Health,
            <br />
            <span className="text-shimmer">united by AI</span>.
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-xl">
            EvolveGit ID gives every member instant access to e-learning,
            healthcare, SOS support and more, one secure card, powered by an
            intelligent assistant that guides you to the right service in
            seconds.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center gap-2 h-12 rounded-full bg-white text-brand-deep px-6 font-semibold shadow-glow"
            >
              Apply for ID Card <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              href="#services"
              className="inline-flex items-center h-12 rounded-full border border-white/30 px-6 font-semibold hover:bg-white/10 transition-colors"
            >
              Explore services
            </motion.a>
          </div>
          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              ["120k+", "Members"],
              ["48", "Districts"],
              ["24/7", "AI SOS"],
            ].map(([n, l], i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <dt className="text-3xl font-bold">{n}</dt>
                <dd className="text-xs text-white/70 uppercase tracking-wider">
                  {l}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative aspect-square max-w-130 mx-auto w-full"
        >
          {/* outer rotating ring */}
          <div className="absolute inset-0 rounded-full border border-white/20 animate-spin-slow" />
          <div className="absolute inset-6 rounded-full border border-dashed border-white/15 animate-spin-reverse" />
          <div className="absolute inset-0 rounded-full bg-brand-glow/30 blur-3xl animate-pulse-glow" />

          <div className="absolute inset-[14%] rounded-full overflow-hidden border border-white/30 shadow-glow animate-float">
            <img
              src={heroImg}
              alt="Student accessing EvolveGit AI-powered services"
              width={1280}
              height={1280}
              className="w-full h-full object-cover"
            />
          </div>

          {/* <div
            className="absolute inset-0  animate-spin-slow"
            style={{ ["--orbit-r" as string]: "0px" }}
          >
            {orbitIcons.map(({ Icon, angle }, i) => (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{
                  transform: `translate(-50%,-50%) rotate(${angle}deg) translateY(-46%) rotate(-${angle}deg)`,
                }}
              >
                <div className="w-11 h-11 rounded-xl bg-white/95 backdrop-blur shadow-glow grid place-items-center text-brand-deep">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div> */}
        </motion.div>
      </div>
    </section>
  );
}
