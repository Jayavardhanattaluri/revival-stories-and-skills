import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  House,
  Laptop,
  Search,
  Shirt,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { MediaFrame } from "@/components/editorial/media-frame";
import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { productCatalog, productCategories } from "@/lib/company-content";
import { siteAssets } from "@/lib/site-assets";

const pageSize = 8;

const priceCeiling = Math.max(100, ...productCatalog.map((product) => product.price));
const priceFloor = Math.min(...productCatalog.map((product) => product.price));

const categories = productCategories.filter((item) => item !== "All");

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
    title: "Register interest",
    description:
      "Tell us which collection fits your work. We add you to the release list for that line.",
  },
  {
    title: "Scope the build",
    description:
      "We confirm configuration, volume, and delivery timelines with your team before anything is committed.",
  },
  {
    title: "Ship and support",
    description:
      "Hardware arrives with documentation, setup support, and a direct line back to the team.",
  },
];

function categoryIcon(category: string) {
  if (category === "Electronics") return Laptop;
  if (category === "Fashion") return Shirt;
  if (category === "Home") return House;
  if (category === "Sports") return Dumbbell;
  return SlidersHorizontal;
}

function displayCategory(category: string) {
  return category === "All" ? "General" : category;
}

function ShopHero() {
  return (
    <section className="shop-hero" aria-label="Shop and upcoming hardware">
      <div className="site-container shop-hero__inner">
        <div className="shop-hero__copy">
          <p className="site-eyebrow">Shop · Upcoming hardware</p>
          <h1 className="shop-hero__title">
            The next release is <em>in the workshop.</em>
          </h1>
          <p className="shop-hero__lead">
            A curated look at the hardware, kits, and devices we are preparing — plus the working
            catalog behind them. Nothing here is a promise of a ship date; everything here is on the
            bench.
          </p>

          <div className="shop-hero__actions">
            <Button asChild size="lg">
              <a href="#catalog">
                Browse the catalog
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
                <dt>Catalog</dt>
                <dd>{productCatalog.length} items in preview</dd>
              </div>
              <div>
                <dt>Collections</dt>
                <dd>{categories.length} categories</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Pre-orders opening soon</dd>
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

function UpcomingSection() {
  return (
    <section className="site-section shop-featured" aria-label="Upcoming hardware">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Upcoming hardware"
            title={
              <>
                Three lines on the <em>bench.</em>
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

function CatalogSection() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof productCategories)[number]>("All");
  const [maxPrice, setMaxPrice] = useState(priceCeiling);
  const [currentPage, setCurrentPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredProducts = useMemo(
    () =>
      productCatalog.filter((product) => {
        const categoryMatches = category === "All" || product.category === category;
        const searchMatches = product.name.toLowerCase().includes(search.trim().toLowerCase());
        return categoryMatches && searchMatches && product.price <= maxPrice;
      }),
    [category, maxPrice, search],
  );

  const pageCount = Math.ceil(filteredProducts.length / pageSize);
  const activePage = pageCount === 0 ? 1 : Math.min(currentPage, pageCount);
  const firstItem = (activePage - 1) * pageSize;
  const visibleProducts = filteredProducts.slice(firstItem, firstItem + pageSize);
  const isFiltered = category !== "All" || maxPrice !== priceCeiling || search.length > 0;

  useEffect(() => {
    setCurrentPage(1);
  }, [category, maxPrice, search]);

  useEffect(() => {
    if (!filtersOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFiltersOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtersOpen]);

  function resetFilters() {
    setCategory("All");
    setMaxPrice(priceCeiling);
    setSearch("");
  }

  return (
    <section className="site-section shop-catalog" id="catalog">
      <div className="site-container">
        <div className="shop-section-head">
          <SectionHeader
            eyebrow="Catalog preview"
            title={
              <>
                Browse the <em>collection.</em>
              </>
            }
            description="Every item below is part of the working catalog we are preparing for release. Filter by category or price to narrow the preview."
          />
          <p className="shop-section-note">
            {productCatalog.length} items · Prices in INR · Updated regularly
          </p>
        </div>

        <div className="shop-toolbar">
          <label className="shop-search" htmlFor="product-search">
            <Search className="shop-search__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
            <Input
              id="product-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="site-form-field shop-search__input pl-11"
              placeholder="Search the catalog"
            />
          </label>

          <div className="shop-chips" role="group" aria-label="Filter by category">
            {productCategories.map((item) => (
              <button
                key={item}
                type="button"
                className="shop-chip"
                data-active={category === item}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <Button
            variant="outline"
            className="shop-filter-button"
            onClick={() => setFiltersOpen(true)}
          >
            <SlidersHorizontal aria-hidden="true" /> Price
          </Button>
        </div>

        <div className="shop-status">
          <p>
            Showing <strong>{filteredProducts.length}</strong> of {productCatalog.length} products
          </p>
          {isFiltered ? (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              Reset filters
            </Button>
          ) : null}
        </div>

        {visibleProducts.length > 0 ? (
          <div className="shop-grid">
            {visibleProducts.map((product, index) => {
              const Icon = categoryIcon(product.category);

              return (
                <article className="shop-product" key={product.id}>
                  <div className="shop-product__visual">
                    <span className="shop-product__index" aria-hidden="true">
                      {String(firstItem + index + 1).padStart(2, "0")}
                    </span>
                    <Icon size={42} strokeWidth={1.25} aria-hidden="true" />
                    <span className="shop-product__tag">Coming soon</span>
                  </div>
                  <div className="shop-product__body">
                    <p className="shop-product__category">{displayCategory(product.category)}</p>
                    <h3>{product.name}</h3>
                    <div className="shop-product__footer">
                      <p className="shop-product__price">₹{product.price.toFixed(2)}</p>
                      <span className="shop-product__note">Indicative</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="shop-empty">
            <p>No products match these filters.</p>
            <Button variant="link" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        )}

        {pageCount > 1 ? (
          <nav className="shop-pagination" aria-label="Product pages">
            <Button
              variant="outline"
              size="sm"
              disabled={activePage === 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            >
              <ChevronLeft aria-hidden="true" /> Previous
            </Button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
              <Button
                key={page}
                variant={page === activePage ? "default" : "outline"}
                size="sm"
                aria-current={page === activePage ? "page" : undefined}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={activePage === pageCount}
              onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
            >
              Next <ChevronRight aria-hidden="true" />
            </Button>
          </nav>
        ) : null}
      </div>

      {filtersOpen ? (
        <div
          className="shop-dialog-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setFiltersOpen(false);
          }}
        >
          <section
            className="site-card shop-filter-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-filter-title"
          >
            <div className="shop-filter-dialog__head">
              <div>
                <p className="site-eyebrow">Narrow the preview</p>
                <h2 id="product-filter-title">Filter by price</h2>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close filters"
                onClick={() => setFiltersOpen(false)}
              >
                <X aria-hidden="true" />
              </Button>
            </div>

            <label className="shop-filter-price" htmlFor="product-price">
              <span>
                Maximum price <strong>₹{maxPrice}</strong>
              </span>
              <input
                id="product-price"
                type="range"
                min={priceFloor}
                max={priceCeiling}
                step="10"
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
              />
              <span className="shop-filter-price__scale" aria-hidden="true">
                <span>₹{priceFloor}</span>
                <span>₹{priceCeiling}</span>
              </span>
            </label>

            <div className="shop-filter-dialog__actions">
              <Button variant="outline" onClick={resetFilters}>
                Reset
              </Button>
              <Button onClick={() => setFiltersOpen(false)}>Apply filters</Button>
            </div>
          </section>
        </div>
      ) : null}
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
    <section className="shop-cta" aria-label="Register interest">
      <div className="site-container shop-cta__inner">
        <div>
          <p className="site-eyebrow">Early access</p>
          <h2>
            Want the first <em>look?</em>
          </h2>
          <p>
            Tell us which line you are waiting on. We will share specifications and availability as
            soon as they are ready.
          </p>
        </div>
        <div className="shop-cta__actions">
          <Button asChild variant="glass" size="lg">
            <Link to="/" hash="contact">
              Register interest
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
      <UpcomingSection />
      <CatalogSection />
      <ProcessSection />
      <ShopCta />
    </>
  );
}
