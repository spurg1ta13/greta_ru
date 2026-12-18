import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useRef, useState } from "react";

import backgroundPoster from "@/assets/greta-creative-background.webp.asset.json";

import { ContactFooter } from "@/components/site/ContactFooter";

import { Hero } from "@/components/site/Hero";
import { Projects } from "@/components/site/Projects";
import { Skills } from "@/components/site/Skills";
import { Timeline } from "@/components/site/Timeline";
import { projectJsonLdNodes } from "@/lib/project-schema";
import { trackVisit } from "@/lib/visit-tracker";

const GretaChat = lazy(() =>
  import("@/components/site/GretaChat").then((m) => ({ default: m.GretaChat })),
);

const title = "Greta — ISTQB QA Specialist & AI Product Builder";
const description =
  "Meet Greta: ISTQB-certified QA specialist and AI product builder in Thessaloniki. 8+ years across product delivery, software testing and live web products.";

const person = {
  "@type": "Person",
  "@id": "https://gretagreta.eu/#greta",
  name: "Greta",
  jobTitle: "QA Product Engineer & AI Product Builder",
  description:
    "Greta is an ISTQB-certified QA specialist and AI product builder based in Thessaloniki, Greece, with 8+ years across IT project management, software testing and product delivery. She works on international projects with cross-functional teams and B2B clients across Europe, the USA and New Zealand, and builds, tests and launches websites and applications independently.",
  email: "mailto:greta@gretagreta.eu",
  telephone: "+306975835277",
  url: "https://gretagreta.eu/",
  address: { "@type": "PostalAddress", addressLocality: "Thessaloniki", addressCountry: "GR" },
  sameAs: ["https://github.com/spurg1ta13", "https://www.linkedin.com/in/gretaruseckeqa"],
  knowsLanguage: ["en", "el", "lt", "ru"],
  knowsAbout: [
    "Software Testing",
    "ISTQB",
    "QA Strategy",
    "Test Automation",
    "End-to-end testing",
    "AI-assisted development",
    "Prompt engineering",
    "React",
    "TypeScript",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "certification",
    name: "ISTQB Certified Tester Foundation Level",
  },
  seeks: {
    "@type": "Demand",
    name: "Custom product development projects",
  },
};

const faq = {
  "@type": "FAQPage",
  "@id": "https://gretagreta.eu/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Greta?",
      acceptedAnswer: {
        "@type": "Answer",
        text: person.description,
      },
    },
    {
      "@type": "Question",
      name: "What QA certification does Greta hold?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "She is an ISTQB Certified Tester at Foundation Level, covering test design techniques, test management, defect lifecycle and quality processes.",
      },
    },
    {
      "@type": "Question",
      name: "What projects has Greta built?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Her live products include CleanUpSKG, Tananger Dyreklinikk, Neorama, NE*** Files storage secure system, Devcraft and Lotus Bloom. She builds, tests and launches websites and applications independently.",
      },
    },
    {
      "@type": "Question",
      name: "Is Greta available for work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. She is open to custom product development, and can be reached through the contact form on this site or at greta@gretagreta.eu.",
      },
    },
  ],
};

const localBusiness = {
  "@type": "ProfessionalService",
  "@id": "https://gretagreta.eu/#business",
  name: "Greta — QA & AI Product Development",
  description:
    "Independent QA consulting and AI-assisted product development: test strategy, E2E testing and production-ready web applications.",
  url: "https://gretagreta.eu/",
  email: "mailto:greta@gretagreta.eu",
  telephone: "+306975835277",
  image:
    "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/623d0f94-4d37-40c9-bc9c-ca33c2063794/id-preview-91efc197--7b07a86f-6a5c-4be8-8cd6-b2b3157e6469.lovable.app-1785937822203.png",
  address: { "@type": "PostalAddress", addressLocality: "Thessaloniki", addressCountry: "GR" },
  areaServed: "Worldwide",
  availableLanguage: ["en", "el", "lt", "ru"],
  founder: { "@id": "https://gretagreta.eu/#greta" },
  sameAs: ["https://github.com/spurg1ta13", "https://www.linkedin.com/in/gretaruseckeqa"],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    localBusiness,
    {
      "@type": "WebSite",
      "@id": "https://gretagreta.eu/#website",
      name: "Greta — Portfolio",
      url: "https://gretagreta.eu/",
      inLanguage: ["en", "el"],
      about: { "@id": "https://gretagreta.eu/#greta" },
      publisher: { "@id": "https://gretagreta.eu/#greta" },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://gretagreta.eu/#profilepage",
      name: title,
      description,
      isPartOf: { "@id": "https://gretagreta.eu/#website" },
      mainEntity: { "@id": "https://gretagreta.eu/#greta" },
      hasPart: [{ "@id": "https://gretagreta.eu/#about" }, { "@id": "https://gretagreta.eu/#projects" }],
    },
    {
      "@type": "WebPageElement",
      "@id": "https://gretagreta.eu/#about",
      name: "About Greta — QA Specialist & AI Product Builder",
      description: person.description,
      inLanguage: ["en", "el"],
      about: { "@id": "https://gretagreta.eu/#greta" },
      isPartOf: { "@id": "https://gretagreta.eu/#profilepage" },
    },
    faq,
    ...projectJsonLdNodes,
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Greta, ISTQB certified tester, QA specialist Thessaloniki, QA product engineer, AI product builder, test strategy, E2E testing",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://gretagreta.eu/" },
      { property: "og:site_name", content: "Greta" },
      { property: "og:locale", content: "en_US" },
      { property: "og:locale:alternate", content: "el_GR" },
      { property: "profile:first_name", content: "Greta" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/623d0f94-4d37-40c9-bc9c-ca33c2063794/id-preview-91efc197--7b07a86f-6a5c-4be8-8cd6-b2b3157e6469.lovable.app-1785937822203.png",
      },
      {
        property: "og:image:secure_url",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/623d0f94-4d37-40c9-bc9c-ca33c2063794/id-preview-91efc197--7b07a86f-6a5c-4be8-8cd6-b2b3157e6469.lovable.app-1785937822203.png",
      },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Greta — ISTQB QA Specialist & AI Product Builder portfolio preview",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/623d0f94-4d37-40c9-bc9c-ca33c2063794/id-preview-91efc197--7b07a86f-6a5c-4be8-8cd6-b2b3157e6469.lovable.app-1785937822203.png",
      },
      {
        name: "twitter:image:alt",
        content: "Greta — ISTQB QA Specialist & AI Product Builder portfolio preview",
      },

    ],
    links: [
      { rel: "preload", as: "image", href: backgroundPoster.url, type: "image/webp", fetchPriority: "high" },
      { rel: "canonical", href: "https://gretagreta.eu/" },
      { rel: "alternate", hrefLang: "en", href: "https://gretagreta.eu/" },
      { rel: "alternate", hrefLang: "el", href: "https://gretagreta.eu/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://gretagreta.eu/" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});


function DeferredGretaChat() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (show) {
    return (
      <Suspense fallback={<div id="greta-ai" className="min-h-[880px] scroll-mt-24" aria-hidden="true" />}>
        <GretaChat />
      </Suspense>
    );
  }

  return <div ref={ref} id="greta-ai" className="min-h-[880px] scroll-mt-24" aria-hidden="true" />;
}

function Index() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.history.scrollRestoration) window.history.scrollRestoration = "manual";
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    const track = () => trackVisit(document.documentElement.lang || "en");
    track();
    window.addEventListener("gdpr-consent-change", track);
    return () => window.removeEventListener("gdpr-consent-change", track);
  }, []);


  return (
    <main>
      <Hero />

      <Timeline />
      <Projects />
      <Skills />
      <DeferredGretaChat />
      <ContactFooter />
    </main>
  );
}
