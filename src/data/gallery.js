// ./src/data/gallery.js
import Deco from "../images/Deco/DecoVaiana.jpg"
const galleryItems = [
  {
    id: 1,
    src: "../images/Deco/DecoVaiana.jpg",
    alt: "Décoration thème Vaiana",
    category: "Décoration",
  },
  { 
    id: 2,
    src: "/images/gallery/box-bebe.webp",
    alt: "Box Bébé personnalisée",
    category: "Box",
  },
  {
    id: 3,
    src: "/images/gallery/objet-tshirt.webp",
    alt: "T-shirt personnalisé",
    category: "Personnalisés",
  },
  // ➕ ajoute tes autres photos ici
];

export const galleryCategories = ["Tous", "Décoration", "Box", "Personnalisés"];

export default galleryItems;
