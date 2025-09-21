import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Rug Repair & Restoration — Photo‑First Website
 * ------------------------------------------------
 * • Single‑file React component with Tailwind CSS classes
 * • Ultra‑simple, super‑fast gallery designed for LARGE image sets
 * • Category filters, search, lazy loading, masonry layout, and a lightweight lightbox
 * • Drop your images into /public/images/<category>/ as both thumb (e.g., 640px) and full (e.g., 1600px)
 * • Edit the CATEGORIES and IMAGES arrays below (or load JSON from a CMS later)
 * • Deploy anywhere (Vercel, Netlify, GitHub Pages) as a React app
 *
 * Notes on performance:
 * - Thumbnails (e.g., 640w) keep the masonry grid light and fast.
 * - Full images (e.g., 1600w) appear in the lightbox only on demand.
 * - Uses native <img loading="lazy">, srcSet + sizes, and incremental rendering.
 * - You can swap the static IMAGES array with URLs from Cloudinary/Imgix for auto‑thumbs.
 */

// 1) Define your categories (edit labels as you see fit)
const CATEGORIES = [
  { id: "all", name: "All" },
  { id: "native-american", name: "Native American" },
  { id: "south-american", name: "South American" },
  { id: "indian", name: "Indian" },
  { id: "turkish", name: "Turkish" },
  { id: "persian", name: "Persian" },
  { id: "moroccan", name: "Moroccan" },
  { id: "modern", name: "Modern" },
  { id: "cleaning", name: "Cleaning" },
  { id: "repairs", name: "Repairs" },
  { id: "restoration", name: "Restoration" },
];

// 2) Sample images — replace with your real assets.
//    Guideline: keep BOTH a small thumbnail and a larger full image for best UX.
//    thumb: ~640px wide JPG/WebP; full: ~1600px wide JPG/WebP. Provide width/height for layout stability.
const IMAGES = [
  // Native American
  {
    id: "na-01",
    category: "native-american",
    alt: "Navajo rug restoration — edge binding before/after",
    thumb: "/images/native-american/na-01_640.jpg",
    full: "/images/native-american/na-01_1600.jpg",
    width: 1600,
    height: 1067,
  },
  {
    id: "na-02",
    category: "native-american",
    alt: "Navajo rug cleaning — dust removal prep",
    thumb: "/images/native-american/na-02_640.jpg",
    full: "/images/native-american/na-02_1600.jpg",
    width: 1600,
    height: 1067,
  },
  // Turkish
  {
    id: "tr-01",
    category: "turkish",
    alt: "Turkish rug fringe repair close‑up",
    thumb: "/images/turkish/tr-01_640.jpg",
    full: "/images/turkish/tr-01_1600.jpg",
    width: 1600,
    height: 1067,
  },
  {
    id: "tr-02",
    category: "turkish",
    alt: "Color restoration on Turkish rug medallion",
    thumb: "/images/turkish/tr-02_640.jpg",
    full: "/images/turkish/tr-02_1600.jpg",
    width: 1600,
    height: 1200,
  },
  // Indian
  {
    id: "in-01",
    category: "indian",
    alt: "Indian rug pile repair — re‑weaving detail",
    thumb: "/images/indian/in-01_640.jpg",
    full: "/images/indian/in-01_1600.jpg",
    width: 1600,
    height: 1067,
  },
  // South American
  {
    id: "sa-01",
    category: "south-american",
    alt: "South American flatweave cleaning stage",
    thumb: "/images/south-american/sa-01_640.jpg",
    full: "/images/south-american/sa-01_1600.jpg",
    width: 1600,
    height: 1067,
  },
  // Cleaning / Repairs / Restoration (service showcases)
  {
    id: "cl-01",
    category: "cleaning",
    alt: "Deep cleaning — gentle hand wash",
    thumb: "/images/cleaning/cl-01_640.jpg",
    full: "/images/cleaning/cl-01_1600.jpg",
    width: 1600,
    height: 1067,
  },
  {
    id: "rp-01",
    category: "repairs",
    alt: "Edge binding repair — loom setup",
    thumb: "/images/repairs/rp-01_640.jpg",
    full: "/images/repairs/rp-01_1600.jpg",
    width: 1600,
    height: 1067,
  },
  {
    id: "rs-01",
    category: "restoration",
    alt: "Restoration — color‑matched fiber reweave",
    thumb: "/images/restoration/rs-01_640.jpg",
    full: "/images/restoration/rs-01_1600.jpg",
    width: 1600,
    height: 1067,
  },
];

// Utility: group counts by category for filter badges
function useCategoryCounts(images) {
  return useMemo(() => {
    const m = new Map();
    images.forEach((img) => {
      m.set(img.category, (m.get(img.category) || 0) + 1);
    });
    return m;
  }, [images]);
}

// Lightweight Lightbox
function Lightbox({ open, items, index, onClose, onPrev, onNext }) {
  const item = items[index];
  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, onPrev, onNext]);

  if (!open || !item) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <figure
        className="relative max-w-[95vw] max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.full}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="eager"
          className="max-h-[80vh] w-auto h-auto mx-auto rounded-xl shadow-2xl"
        />
        <figcaption className="text-center text-white/80 mt-3 text-sm">
          {item.alt}
        </figcaption>
        <button
          onClick={onPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20"
          aria-label="Previous"
        >
          ‹
        </button>
        <button
          onClick={onNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20"
          aria-label="Next"
        >
          ›
        </button>
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 p-2 rounded-full bg-white text-black text-xs"
          aria-label="Close"
        >
          ✕
        </button>
      </figure>
    </div>
  );
}

// Incremental Masonry Gallery with filtering & search
function Gallery({ allImages }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(24); // render increment size
  const loadMoreRef = useRef(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allImages.filter((img) => {
      const inCat = category === "all" || img.category === category;
      const inText = !q || (img.alt || "").toLowerCase().includes(q);
      return inCat && inText;
    });
  }, [allImages, category, query]);

  useEffect(() => {
    // reset visible when filters change
    setVisible(24);
  }, [category, query]);

  // Infinite scroll via IntersectionObserver
  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setVisible((v) => Math.min(v + 24, filtered.length));
        }
      });
    });
    io.observe(el);
    return () => io.disconnect();
  }, [filtered.length]);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openAt = (i) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  };

  const onPrev = () => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length);
  const onNext = () => setLightboxIndex((i) => (i + 1) % filtered.length);

  const counts = useCategoryCounts(allImages);

  return (
    <section id="work" className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`px-3 py-1.5 rounded-full border text-sm transition ${
                  category === c.id
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-gray-300 hover:border-black"
                }`}
              >
                {c.name}
                {c.id !== "all" && (
                  <span className="ml-2 text-xs text-black/60">{counts.get(c.id) || 0}</span>
                )}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search captions…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 pr-9 focus:outline-none focus:ring-2 focus:ring-black/20"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">🔎</span>
          </div>
        </div>

        {/* Masonry grid */}
        <div className="mt-6 [column-fill:_balance] columns-1 sm:columns-2 lg:columns-3 gap-4">
          {filtered.slice(0, visible).map((img, i) => (
            <button
              key={img.id}
              onClick={() => openAt(i)}
              className="mb-4 w-full break-inside-avoid"
              aria-label={`Open ${img.alt}`}
            >
              <img
                src={img.thumb}
                alt={img.alt}
                width={Math.round(img.width * 0.4)}
                height={Math.round(img.height * 0.4)}
                loading="lazy"
                srcSet={`${img.thumb} 640w, ${img.full} 1600w`}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="w-full h-auto rounded-2xl shadow-sm hover:shadow-md transition"
              />
              <div className="text-xs text-black/60 mt-1">{img.alt}</div>
            </button>
          ))}
        </div>

        {/* Load more sentinel */}
        <div ref={loadMoreRef} className="h-8"></div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <p className="text-center text-black/60 mt-12">No images match that filter.</p>
        )}
      </div>

      <Lightbox
        open={lightboxOpen}
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={onPrev}
        onNext={onNext}
      />
    </section>
  );
}

export default function RugStudioSite() {
  return (
    <main className="font-sans text-black">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-100 via-white to-white"></div>
        <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                Expert Rug Repair, Restoration & Cleaning
              </h1>
              <p className="mt-4 text-lg text-black/70">
                Hand‑work on Native American, South American, Indian, Turkish,
                Persian, Moroccan, and modern rugs. We repair edges and fringes,
                reweave holes, stabilize tears, deep‑clean, and restore color —
                always with museum‑grade care.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#work" className="px-5 py-2.5 rounded-xl bg-black text-white hover:opacity-90">
                  See the Work
                </a>
                <a href="#contact" className="px-5 py-2.5 rounded-xl border border-black hover:bg-black hover:text-white">
                  Get a Quote
                </a>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-black/70 max-w-xl">
                <li>• Edge & fringe repair</li>
                <li>• Reweaving & patching</li>
                <li>• Color restoration</li>
                <li>• Hand washing & cleaning</li>
                <li>• Moth & odor treatment</li>
                <li>• Appraisals & advice</li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] w-full rounded-3xl bg-gray-100 overflow-hidden shadow-sm">
                {/* Replace this hero image with a signature piece */}
                <img
                  src="/images/hero/hero_1600.jpg"
                  alt="Before/after restoration collage"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow">
                <span className="text-sm">Photo‑first gallery • Fast & smooth</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Services blurb */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-bold">Services</h2>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Repairs",
                desc: "Edges, bindings, fringes, patching, and structural stabilization to stop unraveling and extend life.",
              },
              {
                title: "Restoration",
                desc: "Conservation‑minded reweaving and color work to blend damage into the original pattern.",
              },
              {
                title: "Cleaning",
                desc: "Gentle, hand‑wash process tailored to dyes and fibers — lifts soil while protecting character.",
              },
            ].map((s) => (
              <div key={s.title} className="p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition bg-white">
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-black/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <Gallery allImages={IMAGES} />

      {/* About */}
      <section className="bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold">Craft you can see up close</h2>
            <p className="mt-3 text-black/70">
              Every rug has a story. We focus on respectful, reversible techniques
              that preserve originality. If you bring a rug for cleaning or repair,
              we’ll walk through options, provide a clear quote, and document the process with photos.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-sm">
            <img
              src="/images/about/bench_1600.jpg"
              alt="Workbench with tools and wool color cards"
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold">Get a quick estimate</h2>
            <p className="mt-2 text-black/70">
              Send a photo of your rug and any damage. Include dimensions and fiber type if known (wool, silk, etc.).
            </p>
            <ul className="mt-4 text-sm text-black/80">
              <li>Email: <a className="underline" href="mailto:info@yourrugstudio.com">info@yourrugstudio.com</a></li>
              <li>Phone: <a className="underline" href="tel:+15555555555">(555) 555‑5555</a></li>
            </ul>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input className="border rounded-xl px-3 py-2" placeholder="Name" />
              <input className="border rounded-xl px-3 py-2" placeholder="Email" type="email" />
              <input className="border rounded-xl px-3 py-2 sm:col-span-2" placeholder="Phone (optional)" />
              <textarea className="border rounded-xl px-3 py-2 sm:col-span-2" placeholder="Describe the issue" rows={4} />
              <button className="sm:col-span-2 px-5 py-2.5 rounded-xl bg-black text-white hover:opacity-90">Send</button>
            </div>
            <p className="text-xs text-black/50 mt-2">This demo form doesn’t submit. Hook it to your email or a form service.</p>
          </form>
        </div>
      </section>

      <footer className="text-center text-xs text-black/60 py-10">
        © {new Date().getFullYear()} Your Rug Studio — Rug repair, restoration & cleaning
      </footer>
    </main>
  );
}
