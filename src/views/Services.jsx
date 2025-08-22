import React from "react";
import ServiceCard from "../components/ServiceCard";

const Services = () => {
  const services = [
    {
      title: "Box Beauté",
      description: "Serviette, pantoufles, miroir, bouteille et objets personnalisés.",
      image: "/images/BoxBeauteHD.webp",
      icon: "💄",
      items: ["Serviette", "Pantoufles", "Miroir", "Bouteille personnalisée"]
    },
    {
      title: "Box Bébé",
      description: "Bavoir, bonnet, brosse, chaussons, tous personnalisés avec soin.",
      image: "/images/BoxBabyHD.webp",
      icon: "🍼",
      items: ["Bavoir", "Bonnet", "Brosse", "Chaussons personnalisés"]
    }
  ];

  return (
    <section id="services" className="py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <ServiceCard service={services[0]} inStock={false} /> {/* Rupture */}
        <ServiceCard service={services[1]} inStock={true} />  {/* Disponible */}
      </div>
    </section>
  );
};

export default Services;
