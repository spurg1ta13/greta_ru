import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import backgroundVideo from "@/assets/greta-creative-background.mp4.asset.json";
import backgroundPoster from "@/assets/greta-creative-background.webp.asset.json";
const heroIllustration = "/greta-hero.webp";
const heroIllustrationSm = "/greta-hero-sm.webp";
const heroIllustrationXs = "/greta-hero-xs.webp";


import { LanguageToggle } from "@/components/site/LanguageToggle";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

export function Hero() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [backgroundEnabled, setBackgroundEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (preference.matches) {
        videoRef.current?.pause();
        setPlaying(false);
      } else {
        setBackgroundEnabled(true);
        setPlaying(true);
      }
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [playing, backgroundEnabled]);

  const toggleBackground = () => {
    setBackgroundEnabled(true);
    setPlaying((current) => !current);
  };
  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#projects", label: t.nav.projects },
    { href: "#skills", label: t.nav.skills },
    { href: "#greta-ai", label: t.nav.gretaAi },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <>
      <div className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a
            href="#top"
            aria-label="GretaGreta"
            className="shrink-0 rounded-md font-display text-lg font-bold tracking-[-0.04em] outline-hidden transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:text-xl"
          >
            <span className="text-foreground">Greta</span><span className="text-gradient">Greta</span>
          </a>
          <ul className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/blog" className="transition-colors hover:text-primary">
                Blog
              </Link>
            </li>
          </ul>
          <div className="flex shrink-0 items-center gap-1">
            <Link
              to="/blog"
              className="mr-1 text-sm text-muted-foreground transition-colors hover:text-primary md:hidden"
            >
              Blog
            </Link>
            <LanguageToggle />
            <a
              href="https://github.com/spurg1ta13"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Greta on GitHub"
              className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Github className="size-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/gretaruseckeqa"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Greta on LinkedIn"
              className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Linkedin className="size-4" />
            </a>
          </div>
        </nav>
      </div>

      <header className="creative-hero relative isolate overflow-hidden border-b border-border/60">
        <img src={backgroundPoster.url} alt="" aria-hidden="true" width={1280} height={720}
          decoding="async" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-35" />
        {backgroundEnabled && <video ref={videoRef} src={backgroundVideo.url} poster={backgroundPoster.url}
          muted loop playsInline preload="none" aria-hidden="true" onError={() => setPlaying(false)}
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-35" />}
        <div className="creative-hero-wash pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 -z-10 grid-lines opacity-20" aria-hidden="true" />

        <button type="button" onClick={toggleBackground}
          className="absolute bottom-2 right-5 z-20 flex items-center gap-2 rounded-full border border-border bg-background/85 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
          {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
          {playing ? t.hero.pauseBackground : t.hero.playBackground}
        </button>


        <div id="top" className="relative mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
            <div className="relative z-10 min-w-0">
              <p className="hero-enter flex max-w-xl items-start gap-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-primary sm:text-xs">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                {t.hero.kicker}
              </p>
              <h1 className="hero-enter hero-display mt-7 font-bold">
                <span className="block">{t.hero.titleA.trim()}</span>
                <span className="hero-title-accent mt-2 block text-gradient">{t.hero.titleB}</span>
              </h1>
              <p className="hero-enter mt-7 max-w-lg text-base leading-relaxed text-foreground/85 sm:text-xl">
                {t.hero.tagline}
              </p>
              <div className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" variant="hero" className="h-12 rounded-full px-7">
                  <a href="#greta-ai">{t.hero.ctaChat}</a>
                </Button>
                <Button asChild size="lg" variant="outlineSignal" className="h-12 rounded-full px-7">
                  <a href="#projects">{t.hero.ctaProjects}</a>
                </Button>
              </div>
              <p className="hero-enter mt-6 max-w-lg font-mono text-[10px] leading-relaxed tracking-wide text-muted-foreground sm:text-xs">{t.hero.international}</p>
            </div>

            <figure className="hero-visual-enter relative mx-auto w-full max-w-[420px] px-4 pb-6 pt-8 lg:max-w-none lg:px-6">
              <span className="hero-outline-type pointer-events-none absolute -top-5 left-0 z-0 select-none font-display text-[clamp(5rem,10vw,9rem)] font-bold leading-none tracking-tighter" aria-hidden="true">QA + AI</span>
              <div className="hero-art-frame relative z-10 overflow-hidden rounded-[1.5rem] border border-primary/40 bg-surface p-2 sm:p-3">
                <div className="mb-2 flex items-center justify-between px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
                  <span>GRETA / CREATIVE ENGINEER</span>
                  <span className="size-2 rounded-full bg-signal" aria-hidden="true" />
                </div>
                <img src={heroIllustrationSm}
                  srcSet={`${heroIllustrationXs} 480w, ${heroIllustrationSm} 640w, ${heroIllustration} 900w`}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 390px, 82vw"
                  alt="Greta — ISTQB QA Specialist & AI Product Builder"
                  width={900} height={1125} loading="eager" decoding="async" fetchPriority="high"
                  className="relative aspect-[4/5] w-full rounded-xl object-cover" />
              </div>
              <div className="hero-art-stamp absolute -right-1 bottom-14 z-20 grid size-24 rotate-12 place-items-center rounded-full border border-signal/60 bg-background text-center font-display text-sm font-bold leading-tight text-signal shadow-[var(--shadow-signal)] sm:size-28" aria-hidden="true">BUILD.<br />TEST.<br />SHIP.</div>
              <figcaption className="relative z-20 mt-6 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">{t.hero.visualCaption}</figcaption>
            </figure>
          </div>

          <div className="mt-12 grid gap-8 border-t border-border/80 pt-7 sm:mt-16 lg:grid-cols-[1fr_auto] lg:items-center">
            <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {t.hero.workflow.map((label, i) => (
                <li key={label} className="flex items-center gap-3 text-sm font-medium text-foreground sm:text-base">
                  <span className="font-mono text-[10px] text-primary">0{i + 1}</span>{label}
                </li>
              ))}
            </ol>
            <dl className="flex flex-wrap gap-8 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {t.hero.stats.map((stat) => (
                <div key={stat.v}>
                  <dt className="font-display text-2xl font-bold text-foreground">{stat.k}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground">{stat.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>
    </>
  );
}
