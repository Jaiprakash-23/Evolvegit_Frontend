import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { IdCardSection } from "@/components/IdCardSection";
import { Features } from "@/components/Features";
import { Testimonials } from "@/components/Testimonials";
import { CtaFooter } from "@/components/CtaFooter";
import { AiAssistant } from "@/components/AiAssistant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EvolveGit — One ID for Education, Health & SOS Services" },
      {
        name: "description",
        content:
          "EvolveGit ID unlocks education, e-learning, healthcare and 24/7 SOS support for communities — one secure card, every essential service.",
      },
      {
        property: "og:title",
        content: "EvolveGit — One ID for Education, Health & SOS Services",
      },
      {
        property: "og:description",
        content:
          "A single secure ID card giving members access to education, e-learning, healthcare and emergency support.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "EvolveGit",
          description:
            "Community membership providing education, e-learning, healthcare and SOS services through a single ID card.",
          sameAs: [],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <IdCardSection />
      <Features />
      <Testimonials />
      <CtaFooter />
      <AiAssistant />
    </main>
  );
}
