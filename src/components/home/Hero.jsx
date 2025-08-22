import React, { useState, useEffect } from 'react'; 
   
   useEffect(() => {
     const interval = setInterval(() => {
       setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
     }, 3000);
     return () => clearInterval(interval);
   }, []);
 
 const Hero = () => (
    <div className="relative h-screen overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-5000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20"></div>
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white max-w-5xl mx-auto px-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 opacity-90 max-w-3xl mx-auto">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="px-8 py-4 rounded-full text-lg font-semibold transition-all duration-5000 transform hover:scale-105 text-white"
                  style={{backgroundColor: olcColors.primary}}
                  onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
                  onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}
                >
                  Créer ensemble
                </button>
                <button 
                  onClick={() => setCurrentPage('galerie')}
                  className="px-8 py-4 rounded-full text-lg font-semibold transition-all duration-1000 bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30"
                >
                  Voir nos créations
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'opacity-100' : 'opacity-50'
            }`}
            style={{backgroundColor: olcColors.accent}}
          />
        ))}
      </div>
    </div>
  );

  export default Hero;