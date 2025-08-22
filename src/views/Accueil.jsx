import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Menu, X, Phone, Mail, MapPin, Instagram, Facebook, Star, Heart, Gift, Palette, Baby, Sparkles, Camera, Play, Send, Filter, ZoomIn, MessageCircle } from 'lucide-react';
import BoxBaby from "../images/Baby/BoxBabyHD.png";
import LogoArche from "../images/LogoArche.png";
import LogoTshirt from "../images/LogoTshirt.png";
import LogoBox from "../images/LogoBox.png";
import DecoVaiana from "../images/Deco/DecoVaianaHD2.jpg";
import Piraterie from "../images/Shirt/Piraterie.png";
import ServiceCard from "../components/services/ServicesCard.jsx";
import GalleryPreview from '../components/home/GalleryPreview.jsx';



const OLCCreationWebsite = () => {
  const [currentPage, setCurrentPage] = useState('accueil');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  // Configuration des couleurs OLC (simulation du theme Tailwind personnalisé)
  const olcColors = {
    bg: '#fdfaf6',      // fond ivoire
    primary: '#d6a574',  // terracotta douce
    accent: '#f7c59f',   // pêche pastel
    text: '#4b3f2f',     // brun chaud
    muted: '#e8ded5',    // beige clair
  };

  // Données des services
 const services = [
  {
    icon: <Sparkles className="w-8 h-8" style={{ color: olcColors.primary }} />,
    title: "Décoration événementielle",
    description: "Arches à ballons, backdrops personnalisés, mise en scène complète pour baby showers, baptêmes et anniversaires",
    image: LogoArche,
    items: ["Arches à ballons", "Backdrops photo", "Centres de table", "Guirlandes personnalisées"],
    inStock: true,
  },
  {
    icon: <Gift className="w-8 h-8" style={{ color: olcColors.primary }} />,
    title: "Objets personnalisés",
    description: "Dragées, pancartes, t-shirts, bodys bébé et cadeaux invités uniques pour marquer vos événements",
    image: LogoTshirt,
    items: ["Pancartes personnalisées", "T-shirts & bodys", "Cadeaux invités", "Dragées sur mesure"],
    inStock: true,
  },
  {
    icon: <Heart className="w-8 h-8" style={{ color: olcColors.primary }} />,
    title: "Box Beauté",
    description: "Coffrets bien-être avec serviette brodée, pantoufles douillettes, miroir personnalisé et bouteille gravée",
    image: LogoBox,
    items: ["Serviette brodée", "Pantoufles douillettes", "Miroir personnalisé", "Bouteille gravée"],
    inStock: false, // rupture ici
  },
  {
    icon: <Baby className="w-8 h-8" style={{ color: olcColors.primary }} />,
    title: "Box Bébé",
    description: "Ensemble naissance avec chaussons, bavoirs, bonnets et accessoires personnalisés pour accueillir bébé",
    image: LogoBox,
    items: ["Chaussons tricotés", "Bavoirs personnalisés", "Bonnets doux", "Ceinture ombilic"],
    inStock: true,
  },
];

  const testimonials = [
    {
      name: "Marie-Claire T.",
      text: "O'LC Création a rendu le baptême de ma fille absolument magique. Chaque détail était pensé avec amour.",
      rating: 5,
      event: "Baptême"
    },
    {
      name: "Sandrine R.",
      text: "La box bébé était parfaite, tout était fait main avec un goût exquis. Je recommande les yeux fermés !",
      rating: 5,
      event: "Naissance"
    },
    {
      name: "David & Émilie",
      text: "Notre baby shower était de rêve grâce à Lucie et Cynthia. Un travail artisanal remarquable.",
      rating: 5,
      event: "Baby Shower"
    }
  ];

  const galleryItems = [
    { id: 1, category: 'baby-shower', image: '/api/placeholder/350/350', title: 'Arche Baby Shower Rose Poudré' },
    { id: 2, category: 'bapteme', image: '/api/placeholder/350/350', title: 'Décoration Baptême Délicate' },
    { id: 3, category: 'box-bebe', image: '/api/placeholder/350/350', title: 'Box Bébé Complète' },
    { id: 4, category: 'baby-shower', image: '/api/placeholder/350/350', title: 'Backdrop Fleuri' },
    { id: 5, category: 'objets', image: '/api/placeholder/350/350', title: 'Pancartes Mois Bébé' },
    { id: 6, category: 'box-beaute', image: '/api/placeholder/350/350', title: 'Box Beauté Personnalisée' },
    { id: 7, category: 'bapteme', image: '/api/placeholder/350/350', title: 'Centre de Table Baptême' },
    { id: 8, category: 'objets', image: '/api/placeholder/350/350', title: 'Miroirs Fleuris' },
    { id: 9, category: 'baby-shower', image: '/api/placeholder/350/350', title: 'Guirlande Prénom' },
    { id: 10, category: 'box-bebe', image: '/api/placeholder/350/350', title: 'Chaussons Tricotés Main' },
    { id: 11, category: 'objets', image: '/api/placeholder/350/350', title: 'T-shirts Personnalisés' },
    { id: 12, category: 'bapteme', image: '/api/placeholder/350/350', title: 'Ensemble Dragées' }
  ];

  const filterCategories = [
    { id: 'all', label: 'Toutes nos créations' },
    { id: 'baby-shower', label: 'Baby Shower' },
    { id: 'bapteme', label: 'Baptême' },
    { id: 'box-bebe', label: 'Box Bébé' },
    { id: 'box-beaute', label: 'Box Beauté' },
    { id: 'objets', label: 'Objets personnalisés' }
  ];

  const filteredGallery = selectedFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedFilter);

    
  const heroSlides = [
    {
      image: DecoVaiana,
      title: "Créez des souvenirs uniques avec O'LC Création",
      subtitle: "Décorations artisanales et objets personnalisés pour vos événements les plus précieux"
    },
    {
      image: Piraterie,
      title: "Artisanat réunionnais avec amour",
      subtitle: "Chaque création est pensée avec goût, délicatesse et savoir-faire local"
    },
    {
      image: BoxBaby,
      title: "Personnalisez vos moments magiques",
      subtitle: "Box sur mesure, décorations uniques et cadeaux faits main"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Composant Navbar
  const Navbar = () => (
    <nav className="sticky top-0 z-50 shadow-sm" style={{backgroundColor: olcColors.bg}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold" style={{color: olcColors.primary}}>
              O'LC Création
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {[
                { id: 'accueil', label: 'Accueil' },
                { id: 'services', label: 'Nos Services' },
                { id: 'galerie', label: 'Galerie' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'text-white'
                      : 'hover:text-white'
                  }`}
                  style={{
                    backgroundColor: currentPage === item.id ? olcColors.primary : 'transparent',
                    color: currentPage === item.id ? 'white' : olcColors.text
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== item.id) {
                      e.target.style.backgroundColor = olcColors.accent;
                      e.target.style.color = 'white';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== item.id) {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = olcColors.text;
                    }
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{color: olcColors.text}}
              className="hover:opacity-70"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t" style={{backgroundColor: olcColors.bg, borderColor: olcColors.muted}}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {[
              { id: 'accueil', label: 'Accueil' },
              { id: 'apropos', label: 'À propos' },
              { id: 'services', label: 'Nos Services' },
              { id: 'galerie', label: 'Galerie' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors`}
                style={{
                  backgroundColor: currentPage === item.id ? olcColors.primary : 'transparent',
                  color: currentPage === item.id ? 'white' : olcColors.text
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );

  // Composant Footer
  const Footer = () => (
    <footer style={{backgroundColor: olcColors.text, color: olcColors.bg}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4" style={{color: olcColors.accent}}>
              O'LC Création
            </h3>
            <p className="mb-4 opacity-90">
              Créations artisanales réunionnaises sur mesure pour vos événements les plus précieux. 
              Nous mettons notre savoir-faire et notre créativité au service de vos moments magiques.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors" 
                   style={{backgroundColor: olcColors.primary}}
                   onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
                   onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}>
                <Instagram className="w-4 h-4 text-white" />
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors" 
                   style={{backgroundColor: olcColors.primary}}
                   onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
                   onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}>
                <Facebook className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{color: olcColors.accent}}>Contact</h4>
            <div className="space-y-2 opacity-90">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>0692 XX XX XX</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <span>contact@olccreation.re</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>La Réunion, 974</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" style={{color: olcColors.accent}}>Horaires</h4>
            <div className="space-y-1 opacity-90 text-sm">
              <p>Lun - Ven: 9h - 17h</p>
              <p>Samedi: 9h - 12h</p>
              <p>Dimanche: Sur RDV</p>
            </div>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center opacity-75" style={{borderColor: olcColors.primary}}>
          <p>© 2025 O'LC Création. Tous droits réservés. Artisanat réunionnais avec ❤️</p>
        </div>
      </div>
    </footer>
  );

  // Composant Hero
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

  // Composant ServiceCard



  // Page Accueil
  const AccueilPage = () => (
    <div style={{backgroundColor: olcColors.bg}}>
      <Hero />
      
      {/* Aperçu des services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
              Nos Créations Artisanales
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{color: olcColors.text, opacity: 0.8}}>
              Découvrez notre savoir-faire réunionnais à travers des décorations sur mesure 
              et des objets personnalisés pour vos événements les plus précieux
            </p>
          </div>
          
          <section id="services" className="py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} inStock={service.inStock} />
        ))}
      </div>
    </section>
        </div>
      </section>

      {/* Carrousel de réalisations */}
      <section className="py-20" style={{backgroundColor: olcColors.muted}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
              Nos Dernières Réalisations
            </h2>
            <p className="text-xl" style={{color: olcColors.text, opacity: 0.8}}>
              Chaque création raconte une histoire unique
            </p>
          </div>
          
            <GalleryPreview setCurrentPage={setCurrentPage} />
          
          <div className="text-center mt-12">
            <button 
              onClick={() => setCurrentPage('galerie')}
              className="px-8 py-3 rounded-full font-semibold transition-all duration-300 text-white"
              style={{backgroundColor: olcColors.primary}}
              onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
              onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}
            >
              Voir toute la galerie
            </button>
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
              Pourquoi choisir O'LC Création ?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" 
                   style={{backgroundColor: olcColors.muted}}>
                <Heart className="w-8 h-8" style={{color: olcColors.primary}} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{color: olcColors.text}}>
                Fait main avec amour
              </h3>
              <p style={{color: olcColors.text, opacity: 0.8}}>
                Chaque création est réalisée artisanalement avec passion, attention aux détails et savoir-faire local.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" 
                   style={{backgroundColor: olcColors.muted}}>
                <MapPin className="w-8 h-8" style={{color: olcColors.primary}} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{color: olcColors.text}}>
                Entreprise locale réunionnaise
              </h3>
              <p style={{color: olcColors.text, opacity: 0.8}}>
                Basée à La Réunion, nous connaissons les goûts et traditions de notre belle île.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" 
                   style={{backgroundColor: olcColors.muted}}>
                <Palette className="w-8 h-8" style={{color: olcColors.primary}} />
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{color: olcColors.text}}>
                Créations sur mesure
              </h3>
              <p style={{color: olcColors.text, opacity: 0.8}}>
                Nous adaptons chaque création à votre univers, vos couleurs et vos préférences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20" style={{backgroundColor: olcColors.muted}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
              Ce que disent nos clientes
            </h2>
            <p className="text-xl" style={{color: olcColors.text, opacity: 0.8}}>
              Leurs mots valent mieux que tous les discours
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" style={{color: olcColors.accent}} />
                  ))}
                </div>
                <p className="mb-4 italic" style={{color: olcColors.text, opacity: 0.8}}>
                  "{testimonial.text}"
                </p>
                <div className="flex justify-between items-center">
                  <p className="font-semibold" style={{color: olcColors.text}}>
                    {testimonial.name}
                  </p>
                  <span className="text-xs px-2 py-1 rounded-full" 
                        style={{backgroundColor: olcColors.accent, color: 'white'}}>
                    {testimonial.event}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );


  // Page Services
  const ServicesPage = () => (
    <div style={{backgroundColor: olcColors.bg}} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
            Nos Services
          </h1>
          <p className="text-xl" style={{color: olcColors.text, opacity: 0.8}}>
            Découvrez toutes nos créations artisanales
          </p>
        </div>
        
        <div className="space-y-20">
          {services.map((service, index) => (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? '' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-lg w-full"
                  />
                  <div className="absolute top-4 left-4 p-3 rounded-full" style={{backgroundColor: olcColors.bg}}>
                    {service.icon}
                  </div>
                </div>
              </div>
              
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <h2 className="text-3xl font-bold mb-6" style={{color: olcColors.primary}}>
                  {service.title}
                </h2>
                <p className="mb-6 text-lg leading-relaxed" style={{color: olcColors.text, opacity: 0.8}}>
                  {service.description}
                </p>
                
                <div className="p-6 rounded-lg" style={{backgroundColor: olcColors.muted}}>
                  <h3 className="font-semibold mb-4" style={{color: olcColors.text}}>
                    Inclus dans ce service :
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {service.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center">
                        <div className="w-2 h-2 rounded-full mr-3" style={{backgroundColor: olcColors.accent}}></div>
                        <span style={{color: olcColors.text, opacity: 0.8}} className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t" style={{borderColor: olcColors.accent}}>
                    <p className="text-sm" style={{color: olcColors.text, opacity: 0.7}}>
                      ✓ Consultation personnalisée • ✓ Livraison possible • ✓ Suivi de A à Z
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <div className="max-w-2xl mx-auto p-8 rounded-lg" style={{backgroundColor: olcColors.muted}}>
            <h3 className="text-2xl font-bold mb-4" style={{color: olcColors.primary}}>
              Une idée spéciale ?
            </h3>
            <p className="mb-6" style={{color: olcColors.text, opacity: 0.8}}>
              Nous adorons les défis créatifs ! Parlons ensemble de votre projet sur mesure.
            </p>
            <button 
              onClick={() => setCurrentPage('contact')}
              className="px-8 py-3 rounded-full font-semibold transition-all duration-300 text-white"
              style={{backgroundColor: olcColors.primary}}
              onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
              onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}
            >
              Discutons de votre projet
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Page Galerie
  const GaleriePage = () => (
    <div style={{backgroundColor: olcColors.bg}} className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
            Notre Galerie
          </h1>
          <p className="text-xl" style={{color: olcColors.text, opacity: 0.8}}>
            Découvrez nos plus belles réalisations artisanales
          </p>
        </div>
        
        {/* Filtres */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filterCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedFilter === category.id ? 'text-white shadow-lg' : 'bg-white border hover:shadow-md'
              }`}
              style={{
                backgroundColor: selectedFilter === category.id ? olcColors.primary : 'white',
                color: selectedFilter === category.id ? 'white' : olcColors.text,
                borderColor: selectedFilter === category.id ? olcColors.primary : olcColors.muted
              }}
            >
              {category.label}
            </button>
          ))}
        </div>
        
        {/* Galerie */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-medium text-sm">{item.title}</p>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <ZoomIn className="w-8 h-8 text-white opacity-80" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredGallery.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg" style={{color: olcColors.text, opacity: 0.6}}>
              Aucune création trouvée pour cette catégorie.
            </p>
          </div>
        )}
        
        {/* Modal d'image */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:opacity-70 transition-opacity"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-w-full max-h-full rounded-lg"
              />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">{selectedImage.title}</h3>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Page Contact
  const ContactPage = () => {
    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      company: '',
      eventDescription: '',
      message: '',
      services: []
    });

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };

    const handleServiceChange = (service) => {
      setFormData(prev => ({
        ...prev,
        services: prev.services.includes(service)
          ? prev.services.filter(s => s !== service)
          : [...prev.services, service]
      }));
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Données du formulaire:', formData);
      alert('Votre message a été envoyé ! Nous vous répondrons rapidement. 💝');
    };

    return (
      <div style={{backgroundColor: olcColors.muted}} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
              Contactez-nous
            </h1>
            <p className="text-xl" style={{color: olcColors.text, opacity: 0.8}}>
              Parlons ensemble de votre projet créatif
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Formulaire */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-6" style={{color: olcColors.primary}}>
                Votre projet nous intéresse
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: olcColors.text}}>
                      Prénom *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent"
                      style={{
                        borderColor: olcColors.muted,
                        focusRingColor: olcColors.primary
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: olcColors.text}}>
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent"
                      style={{borderColor: olcColors.muted}}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: olcColors.text}}>
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent"
                      style={{borderColor: olcColors.muted}}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{color: olcColors.text}}>
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent"
                      style={{borderColor: olcColors.muted}}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: olcColors.text}}>
                    Nom d'entreprise (facultatif)
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent"
                    style={{borderColor: olcColors.muted}}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: olcColors.text}}>
                    Type d'événement
                  </label>
                  <textarea
                    name="eventDescription"
                    value={formData.eventDescription}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent"
                    style={{borderColor: olcColors.muted}}
                    placeholder="Baptême, baby shower, anniversaire, communion..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-3" style={{color: olcColors.text}}>
                    Services souhaités
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Décoration', 'Box beauté', 'Box bébé', 'Objets personnalisés'].map((service) => (
                      <label key={service} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.services.includes(service)}
                          onChange={() => handleServiceChange(service)}
                          className="mr-2 rounded"
                          style={{accentColor: olcColors.primary}}
                        />
                        <span style={{color: olcColors.text}} className="text-sm">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2" style={{color: olcColors.text}}>
                    Décrivez votre projet
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent"
                    style={{borderColor: olcColors.muted}}
                    placeholder="Couleurs souhaitées, thème, nombre d'invités, budget approximatif..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center text-white"
                  style={{backgroundColor: olcColors.primary}}
                  onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
                  onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Envoyer ma demande
                </button>
              </form>
            </div>
            
            {/* Informations de contact */}
            <div>
              <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
                <h3 className="text-2xl font-bold mb-6" style={{color: olcColors.primary}}>
                  Restons en contact
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="p-2 rounded-full mr-4" style={{backgroundColor: olcColors.muted}}>
                      <Phone className="w-5 h-5" style={{color: olcColors.primary}} />
                    </div>
                    <div>
                      <h4 className="font-semibold" style={{color: olcColors.text}}>Téléphone</h4>
                      <p style={{color: olcColors.text, opacity: 0.8}}>0692 XX XX XX</p>
                      <p className="text-xs mt-1" style={{color: olcColors.text, opacity: 0.6}}>
                        Lun-Ven 9h-17h • Sam 9h-12h
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="p-2 rounded-full mr-4" style={{backgroundColor: olcColors.muted}}>
                      <Mail className="w-5 h-5" style={{color: olcColors.primary}} />
                    </div>
                    <div>
                      <h4 className="font-semibold" style={{color: olcColors.text}}>Email</h4>
                      <p style={{color: olcColors.text, opacity: 0.8}}>contact@olccreation.re</p>
                      <p className="text-xs mt-1" style={{color: olcColors.text, opacity: 0.6}}>
                        Réponse sous 24h
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="p-2 rounded-full mr-4" style={{backgroundColor: olcColors.muted}}>
                      <MapPin className="w-5 h-5" style={{color: olcColors.primary}} />
                    </div>
                    <div>
                      <h4 className="font-semibold" style={{color: olcColors.text}}>Localisation</h4>
                      <p style={{color: olcColors.text, opacity: 0.8}}>La Réunion, 974</p>
                      <p className="text-xs mt-1" style={{color: olcColors.text, opacity: 0.6}}>
                        Livraison possible île entière
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t" style={{borderColor: olcColors.muted}}>
                  <h4 className="font-semibold mb-3" style={{color: olcColors.text}}>
                    Suivez-nous
                  </h4>
                  <div className="flex space-x-3">
                    <a href="#" className="p-3 rounded-full transition-colors text-white"
                       style={{backgroundColor: olcColors.primary}}
                       onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
                       onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}>
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-3 rounded-full transition-colors text-white"
                       style={{backgroundColor: olcColors.primary}}
                       onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
                       onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}>
                      <Facebook className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <button className="w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center text-white shadow-lg"
                        style={{backgroundColor: '#25D366'}}
                        onMouseEnter={(e) => e.target.style.backgroundColor = '#128C7E'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = '#25D366'}>
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contacter via WhatsApp
                </button>
                <p className="text-xs mt-2" style={{color: olcColors.text, opacity: 0.6}}>
                  Réponse rapide garantie
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Blog page (placeholder)
  const BlogPage = () => (
    <div style={{backgroundColor: olcColors.bg}} className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-12 rounded-lg" style={{backgroundColor: olcColors.muted}}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" 
               style={{backgroundColor: olcColors.primary}}>
            <Camera className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4" style={{color: olcColors.text}}>
            Blog à venir
          </h1>
          <p className="text-xl mb-6" style={{color: olcColors.text, opacity: 0.8}}>
            Nous préparons de beaux articles pour vous inspirer dans vos projets créatifs
          </p>
          <p className="italic" style={{color: olcColors.primary}}>
            "La créativité, c'est l'intelligence qui s'amuse"
          </p>
          <div className="mt-8">
            <button 
              onClick={() => setCurrentPage('galerie')}
              className="px-8 py-3 rounded-full font-semibold transition-all duration-300 text-white"
              style={{backgroundColor: olcColors.primary}}
              onMouseEnter={(e) => e.target.style.backgroundColor = olcColors.accent}
              onMouseLeave={(e) => e.target.style.backgroundColor = olcColors.primary}
            >
              Découvrir nos créations
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'accueil':
        return <AccueilPage />;
      case 'apropos':
        return <AproposPage />;
      case 'services':
        return <ServicesPage />;
      case 'galerie':
        return <GaleriePage />;
      case 'contact':
        return <ContactPage />;
      case 'blog':
        return <BlogPage />;
      default:
        return <AccueilPage />;
    }
  };

  return (
    <div className="min-h-screen" style={{backgroundColor: olcColors.bg}}>
      <Navbar />
      {renderPage()}
      <Footer />
    </div>
  );
};

export default OLCCreationWebsite;