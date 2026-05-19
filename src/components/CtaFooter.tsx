import { motion } from "framer-motion";
import Logo from "../assets/evolvegitLogo.png";
export function CtaFooter() {
  return (
    <>
      <section id="contact" className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto rounded-3xl bg-hero-gradient p-12 md:p-16 text-center text-brand-foreground shadow-glow relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <h2 className="relative text-4xl md:text-5xl font-bold tracking-tight">
            Ready for your EvolveGit ID?
          </h2>
          <p className="relative mt-4 text-white/85 max-w-xl mx-auto">
            Join thousands of members already accessing education, healthcare
            and emergency services through a single trusted card.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="you@email.com"
              aria-label="Email address"
              className="flex-1 h-12 rounded-full bg-white/15 backdrop-blur border border-white/25 px-5 placeholder:text-white/60 focus:outline-none focus:bg-white/25 transition"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-white text-brand-deep px-6 font-semibold hover:scale-105 transition-transform"
            >
              Get started
            </button>
          </form>
        </motion.div>
      </section>

      <footer className="border-t border-border py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            {import.meta.env.VITE_MODE !== "development" && (
              <span className="w-7 h-7 rounded-lg bg-hero-gradient grid place-items-center text-brand-foreground p-1">
                <img src={Logo} alt="EvolveGit Logo" />
              </span>
            )}
            <span>All Rights Reserved.</span>
            <span>© {new Date().getFullYear()}</span>
            <span>
              {import.meta.env.VITE_MODE === "development"
                ? import.meta.env.VITE_TITLE || "EvolveGit"
                : "EvolveGit"}
            </span>
          </div>
          <nav className="flex gap-6">
            <a href="#services" className="hover:text-brand">
              Services
            </a>
            <a href="#idcard" className="hover:text-brand">
              ID Card
            </a>
            <a href="#contact" className="hover:text-brand">
              Contact
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
