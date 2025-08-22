// ./components/ServiceCard.jsx
import React from "react";

const olcColors = {
    bg: '#fdfaf6',      // fond ivoire
    primary: '#d6a574',  // terracotta douce
    accent: '#f7c59f',   // pêche pastel
    text: '#4b3f2f',     // brun chaud
    muted: '#e8ded5',    // beige clair
  };

const ServiceCard = ({ service, inStock = true }) => {
  return (
    <div
      className="relative rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      style={{ backgroundColor: "white" }}
    >
      {/* Banderole Rupture de stock */}
      {!inStock && (
        <div className="absolute top-4 -right-16 rotate-45 bg-red-600 text-white text-xs font-bold px-16 py-2 shadow-md z-20">
          Rupture de stock
        </div>
      )}

      <div className="relative">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-48 object-cover"
        />
        <div
          className="absolute top-4 left-4 p-3 rounded-full"
          style={{ backgroundColor: olcColors.bg }}
        >
          {service.icon}
        </div>
      </div>

      <div className="p-6">
        <h3
          className="text-xl font-semibold mb-3"
          style={{ color: olcColors.text }}
        >
          {service.title}
        </h3>
        <p
          className="mb-4 leading-relaxed"
          style={{ color: olcColors.text, opacity: 0.8 }}
        >
          {service.description}
        </p>
        <div className="space-y-1">
          {service.items.map((item, index) => (
            <div key={index} className="flex items-center text-sm">
              <div
                className="w-1.5 h-1.5 rounded-full mr-2"
                style={{ backgroundColor: olcColors.accent }}
              ></div>
              <span style={{ color: olcColors.text, opacity: 0.7 }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
