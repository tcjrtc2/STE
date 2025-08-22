import { Product } from "../types/store";

export const products: Product[] = [
  {
    id: "1",
    name: "Essential Tee",
    price: 89,
    image: "https://images.unsplash.com/photo-1542219550-b1b13a6a29eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZmFzaGlvbiUyMHQtc2hpcnR8ZW58MXx8fHwxNzU1MzI4NDQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black", "Gray"],
    description: "A timeless essential crafted from premium organic cotton. Perfect for everyday wear with its relaxed fit and soft texture."
  },
  {
    id: "2",
    name: "Modern Jacket",
    price: 299,
    image: "https://images.unsplash.com/flagged/photo-1553802922-e345434156e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBqYWNrZXQlMjBjbG90aGluZ3xlbnwxfHx8fDE3NTUzMjg0NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Outerwear",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Olive"],
    description: "Contemporary outerwear designed for the modern lifestyle. Water-resistant fabric with clean lines and functional details."
  },
  {
    id: "3",
    name: "Classic Denim",
    price: 179,
    image: "https://images.unsplash.com/photo-1578693082747-50c396cacd81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwamVhbnMlMjBkZW5pbXxlbnwxfHx8fDE3NTUyNzc2NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Bottoms",
    sizes: ["26", "28", "30", "32", "34", "36"],
    colors: ["Indigo", "Black", "Light Blue"],
    description: "Premium denim with a perfect fit. Made from sustainable cotton with a comfortable stretch for all-day wear."
  },
  {
    id: "4",
    name: "Minimal Dress",
    price: 199,
    image: "https://images.unsplash.com/photo-1524282745852-a463fa495a7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwZHJlc3MlMjBmYXNoaW9ufGVufDF8fHx8MTc1NTMyODQ0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "White", "Navy"],
    description: "Effortlessly elegant dress with clean lines and impeccable tailoring. Perfect for both casual and formal occasions."
  },
  {
    id: "5",
    name: "Structured Bag",
    price: 249,
    image: "https://images.unsplash.com/photo-1613896640137-bb5b31496315?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBiYWd8ZW58MXx8fHwxNzU1MzI4NDQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Accessories",
    sizes: ["One Size"],
    colors: ["Tan", "Black", "Burgundy"],
    description: "Sophisticated handbag crafted from premium leather. Features multiple compartments and adjustable strap for versatility."
  },
  {
    id: "6",
    name: "Essential Sneakers",
    price: 159,
    image: "https://images.unsplash.com/photo-1608384177866-0bca0d225435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwc2hvZXMlMjBzbmVha2Vyc3xlbnwxfHx8fDE3NTUzMjg0NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Footwear",
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["White", "Black", "Gray"],
    description: "Minimalist sneakers with superior comfort and style. Premium materials meet contemporary design for everyday luxury."
  }
];

export const categories = ["All", "Tops", "Bottoms", "Outerwear", "Dresses", "Accessories", "Footwear"];