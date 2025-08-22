import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Accueil', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'Galerie', href: '#' },
    { name: 'Contact', href: '#' },
  ];}

  return (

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
export default Navbar;
