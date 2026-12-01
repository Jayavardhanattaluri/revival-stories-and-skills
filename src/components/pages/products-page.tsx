import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Bluetooth,
  Bot,
  Check,
  CircuitBoard,
  CloudUpload,
  Cog,
  Cpu,
  Factory,
  FileText,
  Gauge,
  GraduationCap,
  Leaf,
  Monitor,
  PlugZap,
  Settings2,
  ShieldCheck,
  ToggleLeft,
  Watch,
  Wifi,
} from "lucide-react";

import { MediaFrame } from "@/components/editorial/media-frame";
import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { Button } from "@/components/ui/button";
import { leafBoard } from "@/lib/leaf-board";
import { siteAssets } from "@/lib/site-assets";

const featureIcons = {
  wifi: Wifi,
  bluetooth: Bluetooth,
  cpu: Cpu,
  power: PlugZap,
  bootloader: Settings2,
  switches: ToggleLeft,
  battery: BatteryCharging,
  ota: CloudUpload,
  motor: Cog,
  display: Monitor,
  io: CircuitBoard,
  servo: Gauge,
  protection: ShieldCheck,
} as const;

const applicationIcons = {
  iot: Wifi,
  robotics: Bot,
  industrial: Factory,
  wearable: Watch,
  education: GraduationCap,
  environment: Leaf,
} as const;

const upcomingHardware = [
  {
    title: "IoT & embedded kits",
    meta: "Sensors · Edge devices",
    description: "Boards, sensors, and edge components for teams prototyping connected products.",
    image: siteAssets.iotTraining,
    imageAlt: "Electronic components and embedded boards used in IoT prototyping",
  },
  {
    title: "Aerial systems",
    meta: "Airframes · Payloads",
    description: "Flight-ready frames, controller stacks, and payload mounts for aerial work.",
    image: siteAssets.droneTraining,
    imageAlt: "A drone used for aerial inspection and training",
  },
  {
    title: "Robotics & automation",
    meta: "Controllers · Lab kits",
    description: "Actuators, controllers, and lab kits for automation courses and pilot builds.",
    image: siteAssets.roboticsTraining,
    imageAlt: "A robotics arm used in an automation lab",
  },
];

const orderSteps = [
  {
    title: "Reserve your board",
    description:
      "Tell us which Leaf Board variant you need and how you plan to use it in your project.",
  },
  {
    title: "Confirm the details",
    description:
      "We confirm configuration, quantity, and delivery timelines with your team before anything is committed.",
  },
  {
    title: "Ship and support",
    description:
      "Your board arrives with documentation, setup support, and a direct line back to the team.",
  },
];

function ShopHero() {
  return (
    <section className="shop-hero" aria-label="Shop and upcoming hardware">
      <div className="site-container shop-hero__inner">
        <div className="shop-hero__copy">
          <p className="site-eyebrow">Shop · Flagship hardware</p>
          <h1 className="shop-hero__title">
            The flagship is <em>ready to build.</em>
          </h1>
          <p className="shop-hero__lead">
            Meet the Leaf Board 2.0 — a dual-core STM32 + ESP32 development board for robotics, IoT,
            and the classroom. The rest of the shop is still on the bench; this one is open for
            pre-order.
          </p>

          <div className="shop-hero__actions">
            <Button asChild size="lg">
              <a href="#leaf-board">
                Explore the Leaf Board
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/" hash="contact">
                Register interest
              </Link>
            </Button>
          </div>
        </div>

        <div className="shop-hero__aside">
          <div className="site-board">
            <p className="site-eyebrow">Release board</p>
            <dl>
              <div>
                <dt>Flagship</dt>
                <dd>Leaf Board 2.0</dd>
              </div>
              <div>
                <dt>Variants</dt>
                <dd>16 GPIO · 32 GPIO</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Pre-orders open</dd>
              </div>
              <div>
                <dt>Base</dt>
                <dd>Mangalagiri, Andhra Pradesh</dd>
              </div>
            </dl>
            <p className="site-board__note">
              Prices shown are indicative while the store is in preview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LeafHero() {
  return (
    <section className="site-section leaf-hero" id="leaf-board" aria-label="Leaf Board 2.0">
      <div className="site-container leaf-hero__inner">
        <Reveal className="leaf-hero__copy">
          <p className="site-eyebrow">Flagship board · Pre-order</p>
          <h2 className="leaf-hero__title">
            Two processors. <em>One board.</em>
          </h2>
          <p className="leaf-hero__lead">
            The Leaf Board 2.0 pairs an STM32U575 microcontroller with an ESP32-S3 wireless SoC —
            real-time control on one side, Wi-Fi and Bluetooth on the other. One board for robotics,
            connected devices, and hands-on learning.
          </p>

          <dl className="leaf-hero__stats">
            {leafBoard.stats.map((stat) => (
              <div className="leaf-hero__stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  <span>{stat.detail}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="leaf-hero__actions">
            <Button asChild size="lg">
              <Link to="/" hash="contact">
                Pre-order the Leaf Board
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#leaf-specs">View specifications</a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={120} className="leaf-hero__media">
          <span className="leaf-hero__badge">Made in India</span>
          <img
            src={leafBoard.image}
            alt={leafBoard.imageAlt}
            width={1200}
            height={774}
            loading="eager"
            decoding="async"
          />
          <p className="leaf-hero__caption">Leaf Board 2.0 · dual-core development board</p>
        </Reveal>
      </div>
    </section>
  );
}

function LeafSpecs() {
  return (
    <section className="site-section leaf-specs" id="leaf-specs">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Technical specifications"
            title={
              <>
                Built for the <em>bench.</em>
              </>
            }
            description="Two processors, a full set of buses, and power options that survive real project hardware — not just a breadboard."
          />
          <p className="shop-section-note">Board-level detail · Leaf Board 2.0</p>
        </div>

        <div className="leaf-specs__grid">
          {leafBoard.specs.map((group, index) => (
            <Reveal key={group.title} delay={index * 60} className="leaf-spec">
              <h3>{group.title}</h3>
              <dl>
                {group.rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeafFeatures() {
  return (
    <section className="site-section leaf-features" aria-label="Leaf Board features">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="On-board features"
            title={
              <>
                Small board. <em>Long list.</em>
              </>
            }
            description="Wireless, power, expansion, and protection are part of the board — so the project starts at the idea, not the wiring."
          />
          <p className="shop-section-note">Included on every Leaf Board 2.0</p>
        </div>

        <div className="leaf-features__grid">
          {leafBoard.features.map((feature, index) => {
            const Icon = featureIcons[feature.icon as keyof typeof featureIcons] ?? Cpu;

            return (
              <Reveal key={feature.title} delay={(index % 4) * 60} className="leaf-feature">
                <span className="leaf-feature__icon">
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LeafVariants() {
  return (
    <section className="site-section leaf-variants" id="leaf-preorder">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Pre-order"
            title={
              <>
                Choose your <em>board.</em>
              </>
            }
            description="Two GPIO configurations for individual builds, plus a classroom route for schools, labs, and cohorts."
          />
          <p className="shop-section-note">Indicative pricing · Pre-order batch</p>
        </div>

        <div className="leaf-variants__grid">
          {leafBoard.variants.map((variant, index) => (
            <Reveal
              key={variant.name}
              delay={index * 70}
              className={`leaf-variant${variant.featured ? " leaf-variant--featured" : ""}`}
            >
              {variant.badge ? <span className="leaf-variant__badge">{variant.badge}</span> : null}
              <h3>{variant.name}</h3>
              <p className="leaf-variant__price">
                {variant.price !== null
                  ? `₹${variant.price.toLocaleString("en-IN")}`
                  : variant.priceNote}
              </p>

              <ul>
                {variant.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="leaf-variant__actions">
                <Button
                  asChild
                  variant={variant.featured ? "default" : "outline"}
                  className="w-full"
                >
                  <Link to="/" hash="contact">
                    {variant.cta}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeafApplications() {
  return (
    <section className="site-section leaf-applications" aria-label="Leaf Board applications">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Applications"
            title={
              <>
                From the classroom to the <em>field.</em>
              </>
            }
            description="The same board scales from a first blinking LED to a deployed sensor network — with the processing and connectivity to match."
          />
          <p className="shop-section-note">Six places teams put the board to work</p>
        </div>

        <div className="leaf-applications__grid">
          {leafBoard.applications.map((application, index) => {
            const Icon =
              applicationIcons[application.icon as keyof typeof applicationIcons] ?? CircuitBoard;

            return (
              <Reveal key={application.title} delay={(index % 3) * 60} className="leaf-application">
                <span className="leaf-application__icon">
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3>{application.title}</h3>
                <p>{application.description}</p>
                <div className="leaf-application__tags">
                  {application.examples.map((example) => (
                    <span key={example}>{example}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LeafResources() {
  return (
    <section className="site-section leaf-resources" aria-label="Leaf Board documentation">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Documentation"
            title={
              <>
                Start with the <em>guides.</em>
              </>
            }
            description="Setup notes, interfacing walkthroughs, and project guides ship with every board — written for the bench, not the datasheet."
          />
          <p className="shop-section-note">Guides included with every Leaf Board</p>
        </div>

        <div className="leaf-resources__inner">
          <ul className="leaf-resource-list">
            {leafBoard.resources.map((resource) => (
              <li className="leaf-resource" key={resource.title}>
                <span className="leaf-resource__icon">
                  <FileText size={16} aria-hidden="true" />
                </span>
                <span className="leaf-resource__body">
                  <strong>{resource.title}</strong>
                  <span>{resource.description}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="leaf-resources__aside">
            <div className="site-board">
              <p className="site-eyebrow">Support</p>
              <h3>Need a hand with your build?</h3>
              <p>
                Tell us what you are making. We can help with pin selection, power, firmware setup,
                and classroom rollouts.
              </p>
              <Button asChild variant="outline">
                <Link to="/" hash="contact">
                  Contact the team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function UpcomingSection() {
  return (
    <section className="site-section shop-featured" aria-label="Upcoming hardware">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Upcoming hardware"
            title={
              <>
                Three more lines on the <em>bench.</em>
              </>
            }
            description="Each line starts from work we already do — connected systems, aerial technology, and automation — and turns it into hardware you can put to use."
          />
          <p className="shop-section-note">
            Pre-orders open with each release. Register interest to be first in line.
          </p>
        </div>

        <div className="shop-featured__grid">
          {upcomingHardware.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="shop-feature">
              <MediaFrame
                src={item.image}
                alt={item.imageAlt}
                aspect="4 / 3"
                fallbackLabel={item.title}
              />
              <div className="shop-feature__body">
                <p className="shop-feature__meta">{item.meta}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to="/" hash="contact" className="shop-feature__link">
                  Register interest
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="site-section shop-steps" aria-label="How ordering works">
      <div className="site-container">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              From interest to <em>delivery.</em>
            </>
          }
          description="No shopping cart yet — just a short, human process while the store is in preview."
        />

        <ol className="shop-steps__grid">
          {orderSteps.map((step, index) => (
            <li className="shop-step" key={step.title}>
              <span className="shop-step__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ShopCta() {
  return (
    <section className="shop-cta" aria-label="Pre-order the Leaf Board">
      <div className="site-container shop-cta__inner">
        <div>
          <p className="site-eyebrow">Pre-order</p>
          <h2>
            Ready to <em>build?</em>
          </h2>
          <p>
            Reserve a Leaf Board 2.0 for your next project, or ask us about classroom and bulk
            pricing. We will confirm availability before anything is committed.
          </p>
        </div>
        <div className="shop-cta__actions">
          <Button asChild variant="glass" size="lg">
            <Link to="/" hash="contact">
              Pre-order the Leaf Board
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="footer" size="lg">
            <Link to="/training">Explore training</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ProductsPage() {
  return (
    <>
      <ShopHero />
      <LeafHero />
      <LeafSpecs />
      <LeafFeatures />
      <LeafVariants />
      <LeafApplications />
      <LeafResources />
      <UpcomingSection />
      <ProcessSection />
      <ShopCta />
    </>
  );
}
