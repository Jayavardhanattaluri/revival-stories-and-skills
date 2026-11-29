import { useEffect, useMemo, useState } from "react";
import {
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

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { productCatalog, productCategories } from "@/lib/company-content";

const pageSize = 8;

function categoryIcon(category: string) {
  if (category === "Electronics") return Laptop;
  if (category === "Fashion") return Shirt;
  if (category === "Home") return House;
  if (category === "Sports") return Dumbbell;
  return SlidersHorizontal;
}

export function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof productCategories)[number]>("All");
  const [maxPrice, setMaxPrice] = useState(100);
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
  const firstItem = (currentPage - 1) * pageSize;
  const visibleProducts = filteredProducts.slice(firstItem, firstItem + pageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, maxPrice, search]);

  function resetFilters() {
    setCategory("All");
    setMaxPrice(100);
    setSearch("");
  }

  return (
    <section className="site-section">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">KanProkagno catalog</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Our products</h1>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">
            Explore the product catalog. New releases are being prepared.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1" htmlFor="product-search">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} aria-hidden="true" />
            <Input
              id="product-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="site-form-field pl-10"
              placeholder="Search products"
            />
          </label>
          <Button variant="outline" onClick={() => setFiltersOpen(true)}>
            <SlidersHorizontal aria-hidden="true" /> Filters
          </Button>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-b border-border pb-4">
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </p>
          {(category !== "All" || maxPrice !== 100 || search.length > 0) ? (
            <Button variant="ghost" size="sm" onClick={resetFilters}>Reset filters</Button>
          ) : null}
        </div>

        {visibleProducts.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => {
              const Icon = categoryIcon(product.category);
              return (
                <article className="site-product-tile" key={product.id}>
                  <div className="flex aspect-[4/3] items-center justify-center rounded-sm bg-secondary text-secondary-foreground">
                    <Icon size={38} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <p className="site-eyebrow">{product.category}</p>
                    <h2 className="mt-2 font-semibold">{product.name}</h2>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <p className="font-semibold">₹{product.price.toFixed(2)}</p>
                      <span className="text-xs font-medium text-muted-foreground">Coming soon</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 border-y border-border py-16 text-center">
            <p className="text-lg font-medium">No products match these filters.</p>
            <Button variant="link" className="mt-3" onClick={resetFilters}>Reset filters</Button>
          </div>
        )}

        {pageCount > 1 ? (
          <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Product pages">
            <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}>
              <ChevronLeft aria-hidden="true" /> Previous
            </Button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
              <Button
                key={page}
                variant={page === currentPage ? "default" : "outline"}
                size="sm"
                aria-current={page === currentPage ? "page" : undefined}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </Button>
            ))}
            <Button variant="outline" size="sm" disabled={currentPage === pageCount} onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}>
              Next <ChevronRight aria-hidden="true" />
            </Button>
          </nav>
        ) : null}
      </div>

      {filtersOpen ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-foreground/35 p-4"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setFiltersOpen(false);
          }}
        >
          <section className="site-card w-full max-w-lg p-6" role="dialog" aria-modal="true" aria-labelledby="product-filter-title">
            <div className="flex items-center justify-between gap-4">
              <h2 id="product-filter-title" className="text-xl font-semibold">Filters</h2>
              <Button variant="ghost" size="icon" aria-label="Close filters" onClick={() => setFiltersOpen(false)}>
                <X aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-6 grid gap-6">
              <label className="grid gap-2 text-sm font-medium" htmlFor="product-category">
                Category
                <select
                  id="product-category"
                  className="h-10 rounded-md border border-input bg-background px-3 text-foreground"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as (typeof productCategories)[number])}
                >
                  {productCategories.map((item) => <option value={item} key={item}>{item}</option>)}
                </select>
              </label>
              <label className="grid gap-3 text-sm font-medium" htmlFor="product-price">
                <span className="flex items-center justify-between gap-3">
                  Maximum price <span className="text-muted-foreground">₹{maxPrice}</span>
                </span>
                <input
                  id="product-price"
                  type="range"
                  min="10"
                  max="100"
                  step="10"
                  value={maxPrice}
                  className="w-full accent-brand-orange"
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                />
              </label>
            </div>
            <div className="mt-8 flex justify-end gap-3">
              <Button variant="outline" onClick={resetFilters}>Reset</Button>
              <Button onClick={() => setFiltersOpen(false)}>Apply filters</Button>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}