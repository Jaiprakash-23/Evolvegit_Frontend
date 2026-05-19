import { motion } from "framer-motion";
import {
  GraduationCap,
  Wallet,
  Siren,
  Briefcase,
  Headphones,
  Users,
  Newspaper,
  Bot,
  MapPin,
  HeartPulse,
  Activity,
  School,
} from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    title: "AI Education System",
    desc: "AI-based student tracking, performance analytics, exam insights, and expert mentoring support.",
  },
  {
    icon: Wallet,
    title: "Financial Support",
    desc: "Education financial support with mini-bank features and a smart digital wallet system.",
  },
  {
    icon: Siren,
    title: "Emergency SOS",
    desc: "One-tap emergency alerts with nearby hospital, police, and live location support.",
  },
  {
    icon: Briefcase,
    title: "Job Opportunity",
    desc: "AI-powered career guidance, skill-based job alerts, and employment opportunities.",
  },
  {
    icon: Headphones,
    title: "Online Support",
    desc: "24/7 online assistance with instant problem-solving and learning guidance.",
  },
  {
    icon: Users,
    title: "Family Support",
    desc: "Family safety management, emergency recharge systems, and secure account protection.",
  },
  {
    icon: Newspaper,
    title: "News & Updates",
    desc: "Latest announcements, important updates, and event notifications for members.",
  },
  {
    icon: Bot,
    title: "AI Chatbot System",
    desc: "Smart AI assistant available 24/7 for instant help and personalized support.",
  },
  {
    icon: MapPin,
    title: "SOS & GPS Tracking",
    desc: "Live tracking for parents with panic alerts and emergency authority connection.",
  },
  {
    icon: HeartPulse,
    title: "Health & Mentor Support",
    desc: "Health tracking, online doctor consultations, and mentor-based student support.",
  },
  {
    icon: Activity,
    title: "Activity Support",
    desc: "Support for sports, music, dance, arts, and extracurricular activities.",
  },
  {
    icon: School,
    title: "Teacher Interaction",
    desc: "Student-teacher connection platform with anonymous chat and support tools.",
  },
];

export function Services() {
  return (
    <section id="services" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-brand text-xs font-semibold uppercase tracking-widest">
            Our Smart Services
          </span>

          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            AI-powered services for every member
          </h2>

          <p className="text-muted-foreground mt-4">
            EvolveGit combines education, safety, healthcare, career growth, and
            emergency support into one intelligent ecosystem.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-4 ">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition-all hover:shadow-2xl"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-[0.03] bg-blue-600" />

              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <s.icon className="h-6 w-6" />
              </div>

              <h3 className="relative mt-6 text-xl font-bold text-gray-900">
                {s.title}
              </h3>

              <p className="relative mt-3 text-sm leading-relaxed text-gray-600">
                {s.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
