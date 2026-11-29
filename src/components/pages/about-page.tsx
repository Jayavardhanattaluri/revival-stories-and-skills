import { ArrowRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { companyPrinciples, teamMembers } from "@/lib/company-content";
import { siteAssets } from "@/lib/site-assets";

const values = [
  {
    title: "Innovation",
    description: "We explore new ideas and technologies to create useful, forward-looking solutions.",
  },
  {
    title: "Integrity",
    description: "We build trust through transparency, accountability, and thoughtful decisions.",
  },
  {
    title: "Excellence",
    description: "We aim for high-quality work that helps clients reach their goals.",
  },
];

const showcaseImages = [
  { src: siteAssets.security, alt: "Digital security shield representing cybersecurity work" },
  { src: siteAssets.iotHero, alt: "Connected devices representing Internet of Things solutions" },
  { src: siteAssets.droneHero, alt: "Drone technology used for aerial work" },
  { src: siteAssets.learningService, alt: "Digital learning and product-based training" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2);
}

export function AboutPage() {
  return (
    <>
      <section className="site-hero min-h-[30rem]">
        <img className="site-hero__image" src={siteAssets.iotHero} alt="Connected technology systems" />
        <div className="site-hero__scrim" aria-hidden="true" />
        <div className="site-hero__content">
          <div className="site-hero__copy">
            <p className="site-eyebrow text-primary-foreground">About our company</p>
            <h1 className="site-hero__title">A dynamic and rapidly emerging force</h1>
            <p className="site-hero__description">
              Founded to innovate and transform, KanProkagno brings technology, education, and enterprise services together.
            </p>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="site-section-heading">
            <p className="site-eyebrow">Our mission &amp; values</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Technology with purpose</h2>
            <div className="site-rule" />
            <p className="mt-5 leading-7 text-muted-foreground">
              We are committed to delivering exceptional value through innovation, integrity, and excellence—empowering clients with solutions that support growth.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article className="site-card p-6" key={value.title}>
                <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <Check size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{value.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{value.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            {companyPrinciples.slice(0, 2).map((principle) => (
              <div key={principle.title} className="border-l-4 border-brand-orange pl-5">
                <h3 className="text-xl font-semibold">{principle.title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{principle.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section bg-muted/70">
        <div className="site-container">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="site-eyebrow">Our work showcase</p>
              <h2 className="mt-3 text-3xl font-semibold">Technology in action</h2>
            </div>
            <p className="max-w-2xl leading-7 text-muted-foreground">
              A glimpse of the fields where our team applies practical technology and training solutions.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {showcaseImages.map((item) => (
              <div className="site-card site-image-frame aspect-[4/3]" key={item.src}>
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container">
          <div className="site-section-heading">
            <p className="site-eyebrow">The people behind the work</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Meet our team</h2>
            <div className="site-rule" />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <article className="site-card p-6" key={member.name}>
                <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-xl font-semibold text-secondary-foreground" aria-hidden="true">
                  {initials(member.name)}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-green">{member.role}</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-12">
        <div className="site-container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="max-w-2xl text-2xl font-semibold">Ready to work with us? Get in touch today.</h2>
          <Button asChild size="lg">
            <Link to="/" hash="contact">Contact us <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}