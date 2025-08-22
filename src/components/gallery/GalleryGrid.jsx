// ./components/Gallery.jsx
import React, { useMemo, useState, useEffect, useCallback } from "react";
import { X, ZoomIn, Filter } from "lucide-react";
import galleryItems, { galleryCategories } from "../data/gallery";

const Gallery = () => {
  const [activeCat, setActiveCat] = useState("Tous");
  const [selected, setSelected] = useState(null); // { id, src, alt, … }

  // Dérive les catégories depuis les data si tu ne veux pas de galleryCategories fixes :
  // const categories = useMemo(() => ["Tous", ...Array.from(new Set(galleryItems.map(i => i.category)))], []);
  const categories = galleryCategories?.length
    ? galleryCategories
    : ["Tous", ...Array.from(new Set(galleryItems.map((i) => i.category)))];

  const items = useMemo(() => {
    if (activeCat === "Tous") return galleryItems;
    return galleryItems.filter((i) => i.category === activeCat);
  }, [activeCat]);

  // ESC pour fermer le modal
  const handleKey = useCallback((e) => {
    if (e.key === "Escape") setSelected(null);
  }, []);
  useEffect(() => {
    if (selected) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selected, handleKey]);

  return (
    <section id="galerie" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800">Notre Galerie</h2>
          <p className="text-stone-600 mt-2">Un aperçu de nos décos, box et personnalisations</p>
        </div>

        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition
                  ${isActive ? "bg-amber-600 text-white shadow" : "bg-white text-stone-700 border border-stone-200 hover:shadow"}`}
              >
                <Filter className="w-4 h-4" />
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grille */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((img) => (
            <button
              key={img.id}
              onClick={() => setSelected(img)}
              className="group relative overflow-hidden rounded-lg bg-white shadow hover:shadow-lg transition"
              aria-label={`Voir ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <ZoomIn className="w-5 h-5" />
                  Agrandir
                </div>
              </div>
              {/* Badge cat */}
              <span className="absolute top-3 left-3 text-xs bg-white/90 backdrop-blur px-2 py-1 rounded">
                {img.category}
              </span>
            </button>
          ))}
        </div>

        {/* Modal */}
        {selected && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Fermer"
                className="absolute -top-10 right-0 text-white hover:text-amber-300 transition"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={selected.src}
                alt={selected.alt}
                className="w-full max-h-[80vh] object-contain rounded-lg bg-stone-900"
              />
              <div className="mt-3 text-center text-white/90 text-sm">
                {selected.alt}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
