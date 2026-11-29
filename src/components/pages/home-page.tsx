import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Lightbulb, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ContactSection } from "@/components/contact-section";
import {
  companyPrinciples,
  heroSlides,
  mottoMilestones,
  serviceItems,
  strategyItems,
  trainingHighlights,
} from "@/lib/company-content";

function HomeCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = heroSlides[activeIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  if (!activeSlide) return null;

  function moveSlide(direction: number) {
    setActiveIndex((index) => (index + direction + heroSlides.length) % heroSlides.length);
  }

  return (
    <section className="site-hero" aria-label="KanProkagno Innovation capabilities">
      <img
        key={activeSlide.image}
        className="site-hero__image"
        src={activeSlide.image}
        alt={activeSlide.imageAlt}
        fetchPriority="high"
      />
      <div className="site-hero__scrim" aria-hidden="true" />
      <div className="site-hero__content">
        <div className="site-hero__copy" aria-live="polite">
          <p className="site-eyebrow text-primary-foreground">{activeSlide.label}</p>
          <h1 className="site-hero__title">KanProkagno Innovation</h1>
          <p className="mt-4 text-xl font-medium text-primary-foreground">
            Skyward innovations, grounded in wellness.
          </p>
          <p className="site-hero__description">{activeSlide.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/" hash="services">
                Explore our services <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-foreground">
              <Link to="/" hash="contact">Talk to our team</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="site-hero__controls" aria-label="Hero image controls">
        <Button variant="outline" size="icon" aria-label="Previous slide" onClick={() => moveSlide(-1)}>
          <ArrowLeft aria-hidden="true" />
        </Button>
        {heroSlides.map((slide, index) => (
          <Button
            key={slide.label}
            variant={activeIndex === index ? "default" : "outline"}
            size="icon"
            className="site-hero__dot"
            aria-label={`Show ${slide.label} slide`}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            <span className="sr-only">{slide.label}</span>
          </Button>
        ))}
        <Button variant="outline" size="icon" aria-label="Next slide" onClick={() => moveSlide(1)}>
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="site-section" id="about">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">KanProkagno Innovation Private Limited</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">A dynamic and rapidly emerging force</h2>
          <div className="site-rule" />
          <p className="mt-6 leading-7 text-muted-foreground">
            KanProkagno Innovation nurtures enterprise by reinventing technology across Agri-tech,
            Healthcare, Green Energy, and Education—with services delivered through agility.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {companyPrinciples.map((item) => (
            <article key={item.title} className="site-card p-6">
              <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <Lightbulb size={20} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.content}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link to="/about">Learn more about us <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function MottoSection() {
  return (
    <section className="site-section bg-muted/70" id="moto">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">Our motto</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Ideas, brought to life</h2>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">
            We bring solutions that are efficient, scalable, flexible, feasible, and cost-effective.
            We transform ideas into reality.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {mottoMilestones.map((milestone, index) => (
            <li key={milestone.title} className="relative border-t-2 border-brand-green/30 pt-6">
              <span className="absolute -top-3 left-0 flex size-6 items-center justify-center rounded-full bg-brand-green text-xs font-semibold text-accent-foreground">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold">{milestone.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{milestone.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StrategySection() {
  return (
    <section className="site-section" id="strategy">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">Our strategy</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Work with emerging technologies
          </h2>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">
            We leverage technology and industry trends to deliver solutions for evolving business needs.
          </p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {strategyItems.map((item) => (
            <div key={item} className="flex min-h-16 items-center gap-3 border-b border-border px-2 py-4">
              <ShieldCheck className="shrink-0 text-brand-green" size={20} aria-hidden="true" />
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainingSection() {
  return (
    <section className="site-section bg-brand-green-soft/70" id="training">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">Our expertise</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Training &amp; development</h2>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">
            Equip yourself with practical, industry-relevant skills for the digital age.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trainingHighlights.map((item) => (
            <article className="site-card flex flex-col" key={item.id}>
              <div className="site-image-frame h-52">
                <img src={item.image} alt={item.imageAlt} loading="lazy" width={1200} height={912} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="site-eyebrow">{item.subtitle}</p>
                <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
                <Button asChild variant="link" className="mt-4 justify-start px-0">
                  <Link to="/training">Explore programs <ArrowRight aria-hidden="true" /></Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="site-section" id="services">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">What we offer</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Our services</h2>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">
            Innovative approaches that help businesses thrive in the digital age.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {serviceItems.map((service) => (
            <article key={service.title} className="site-card flex flex-col">
              <div className="site-image-frame h-48">
                <img src={service.image} alt={service.imageAlt} loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="text-2xl" aria-hidden="true">{service.icon}</span>
                <h3 className="mt-3 text-lg font-semibold">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{service.content}</p>
                <Button asChild variant="link" className="mt-4 justify-start px-0">
                  <Link to="/" hash="contact">Ask about this service <ArrowRight aria-hidden="true" /></Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <HomeCarousel />
      <AboutPreview />
      <MottoSection />
      <StrategySection />
      <TrainingSection />
      <ServicesSection />
      <div className="bg-primary py-10 text-primary-foreground">
        <div className="site-container flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase">Let’s collaborate</p>
            <h2 className="mt-2 text-2xl font-semibold">Ready to work with us?</h2>
          </div>
          <Button asChild variant="secondary" size="lg">
            <Link to="/" hash="contact">Get in touch <ArrowDown aria-hidden="true" /></Link>
          </Button>
        </div>
      </div>
      <ContactSection />
    </>
  );
}