import React, { useState, useEffect, useCallback } from 'react';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import galleryItems from '../../data/gallery.js';

const olcColors = {
    bg: '#fdfaf6',      // fond ivoire
    primary: '#d6a574',  // terracotta douce
    accent: '#f7c59f',   // pêche pastel
    text: '#4b3f2f',     // brun chaud
    muted: '#e8ded5',    // beige clair
  };

const GalleryPreview = ({ setCurrentPage }) => {
  const [selected, setSelected] = useState(null);
  
  // Prendre seulement les 6 premières images pour l'aperçu
  const previewImages = galleryItems.slice(0, 6);

  // Navigation dans la modal (sur toute la galerie, pas juste le preview)
  const currentIndex = selected ? galleryItems.findIndex(item => item.id === selected.id) : -1;
  
  const navigateImage = useCallback((direction) => {
    if (!selected) return;
    
    let newIndex;
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % galleryItems.length;
    } else {
      newIndex = currentIndex === 0 ? galleryItems.length - 1 : currentIndex - 1;
    }
    setSelected(galleryItems[newIndex]);
  }, [selected, currentIndex]);

  // Gestion des touches clavier
  const handleKey = useCallback((e) => {
    if (!selected) return;
    
    switch (e.key) {
      case "Escape":
        setSelected(null);
        break;
      case "ArrowLeft":
        navigateImage('prev');
        break;
      case "ArrowRight":
        navigateImage('next');
        break;
      default:
        break;
    }
  }, [selected, navigateImage]);

  useEffect(() => {
    if (selected) {
      window.addEventListener("keydown", handleKey);
      // Empêcher le scroll du body quand modal ouverte
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = 'unset';
    };
  }, [selected, handleKey]);

  return (
    <div>
      {/* Info section */}
      <div className="text-center mb-8">
        <div className="text-sm" style={{color: olcColors.text, opacity: 0.6}}>
          Aperçu de {previewImages.length} créations sur {galleryItems.length} réalisées
        </div>
      </div>

      {/* Grille des images preview (même style que votre Gallery) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {previewImages.map((img, index) => (
          <button
            key={img.id}
            onClick={() => setSelected(img)}
            className="group relative overflow-hidden rounded-lg bg-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            aria-label={`Voir ${img.title}`}
            style={{
              animationDelay: `${index * 50}ms`
            }}
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={img.image}
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
              />
            </div>
            
            {/* Overlay au hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {/* Titre en bas */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-medium text-sm mb-1 line-clamp-2">
                  {img.title}
                </h3>
                {img.description && (
                  <p className="text-xs opacity-90 line-clamp-1">
                    {img.description}
                  </p>
                )}
              </div>

              {/* Icône zoom au centre */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <ZoomIn className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>

            {/* Badge catégorie */}
            <span 
              className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full text-white font-medium"
              style={{backgroundColor: olcColors.accent}}
            >
              {img.category}
            </span>

            {/* Barre accent en bas */}
            <div 
              className="absolute bottom-0 left-0 w-full h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
              style={{backgroundColor: olcColors.primary}}
            />
          </button>
        ))}
      </div>

      {/* Modal complète (même style que votre Gallery) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-6xl w-full h-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header de la modal */}
            <div className="flex justify-between items-center mb-4">
              <div className="bg-black/50 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
                {currentIndex + 1} sur {galleryItems.length}
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Fermer"
                className="p-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Container image avec navigation */}
            <div className="flex-1 flex items-center justify-center relative">
              {/* Bouton précédent */}
              <button
                onClick={() => navigateImage('prev')}
                className="absolute left-4 p-3 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors z-10"
                aria-label="Image précédente"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Image principale */}
              <img
                src={selected.image}
                alt={selected.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />

              {/* Bouton suivant */}
              <button
                onClick={() => navigateImage('next')}
                className="absolute right-4 p-3 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors z-10"
                aria-label="Image suivante"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Informations en bas */}
            <div className="mt-4 bg-black/70 backdrop-blur-sm rounded-lg p-4 text-white">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{selected.title}</h3>
                  {selected.description && (
                    <p className="text-sm opacity-90 mb-2">{selected.description}</p>
                  )}
                  <div className="flex items-center space-x-4 text-xs opacity-75">
                    <span>Catégorie: {selected.category}</span>
                    <span>•</span>
                    <span>Création artisanale</span>
                    <span>•</span>
                    <span>O'LC Création</span>
                  </div>
                </div>
                
                <div className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-2">
                  <button 
                    onClick={() => {
                      setSelected(null);
                      setCurrentPage('galerie');
                    }}
                    className="px-4 py-2 rounded-full text-sm font-medium border border-white/30 text-white hover:bg-white/10 transition-colors"
                  >
                    Voir toute la galerie
                  </button>
                  <button 
                    onClick={() => {
                      setSelected(null);
                      setCurrentPage('contact');
                    }}
                    className="px-6 py-2 rounded-full text-sm font-medium text-white transition-colors"
                    style={{backgroundColor: olcColors.primary}}
                    onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
                    onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}
                  >
                    Demander un devis
                  </button>
                </div>
              </div>
            </div>

            {/* Indicateur navigation clavier */}
            <div className="text-center mt-2 text-white/60 text-xs">
              Utilisez ← → pour naviguer • Échap pour fermer
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPreview;

