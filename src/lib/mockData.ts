import { Outfit, WardrobeItem } from "./types";

export const MOCK_OUTFITS: Outfit[] = [
  {
    id: "1",
    name: "White Cotton Shalwar Kameez",
    brand: "Junaid Jamshed",
    pattern: "Solid with Embroidery",
    description: "A timeless white cotton kurta with delicate thread work on the neckline. Perfect for university or casual gatherings.",
    image: "https://images.unsplash.com/photo-1597933534024-164983088719?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1597933534024-164983088719?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1598211686290-a8ef209d8705?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Casual",
    price: 3500,
    tags: ["classic", "cotton", "embroidery"],
    suitableFor: {
      bodyTypes: ["rectangle", "inverted-triangle", "pear", "apple", "hourglass"],
      skinTones: ["light", "medium", "tan", "dark", "deep"],
      gender: "male",
      occasions: ["university", "casual"],
      weather: ["hot", "mild"],
      stylistTip: "White is a universal classic in Pakistani heritage. The loose cotton weave provides comfort and a clean silhouette for all body types."
    }
  },
  {
    id: "2",
    name: "Royal Velvet Sherwani",
    brand: "Deepak Perwani",
    pattern: "Intricate Zardozi",
    description: "A luxurious deep maroon velvet sherwani with gold zardozi work. The ultimate choice for a groom or close family member.",
    image: "https://images.unsplash.com/photo-1621508654686-809f23efdaba?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1621508654686-809f23efdaba?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1598211686290-a8ef209d8705?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Formal",
    price: 45000,
    tags: ["luxury", "wedding", "velvet"],
    suitableFor: {
      bodyTypes: ["inverted-triangle", "rectangle", "hourglass"],
      skinTones: ["medium", "dark", "deep", "tan"],
      gender: "male",
      occasions: ["wedding"],
      weather: ["cold", "mild"],
      stylistTip: "Deep maroon velvet complements deeper skin tones beautifully. The structured sherwani cut is ideal for broader shoulders."
    }
  },
  {
    id: "3",
    name: "Embroidered Lawn Suit",
    brand: "Sana Safinaz",
    pattern: "Floral Digital Print",
    description: "A vibrant 3-piece lawn suit with a silk dupatta. Features intricate floral patterns inspired by Mughal gardens.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Casual",
    price: 6500,
    tags: ["lawn", "floral", "summer"],
    suitableFor: {
      bodyTypes: ["pear", "hourglass", "apple", "rectangle"],
      skinTones: ["light", "medium", "tan", "dark", "deep"],
      gender: "female",
      occasions: ["university", "casual", "party"],
      weather: ["hot"],
      stylistTip: "Floral lawn is the staple of Pakistani summers. The A-line cut is particularly flattering for pear and hourglass shapes."
    }
  },
  {
    id: "4",
    name: "Peshawari Chappal & Kurta",
    brand: "Khaadi",
    pattern: "Block Print",
    description: "A rustic block-printed mustard kurta paired with traditional Peshawari chappals for a grounded, cultural look.",
    image: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1597933534024-164983088719?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Casual",
    price: 4200,
    tags: ["traditional", "blockprint", "cultural"],
    suitableFor: {
      bodyTypes: ["rectangle", "apple", "inverted-triangle", "pear", "hourglass"],
      skinTones: ["medium", "tan", "dark", "light", "deep"],
      gender: "male",
      occasions: ["casual", "university"],
      weather: ["hot", "mild"],
      stylistTip: "Mustard tones work exceptionally well with South Asian skin undertones. Pair with Peshawari chappals for an authentic ethnic look."
    }
  },
  {
    id: "5",
    name: "Chiffon Party Wear",
    brand: "Maria B",
    pattern: "Sequined Mesh",
    description: "An elegant pastel green chiffon kameez with heavy sequin work and a matching sharara. Perfect for evening parties.",
    image: "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Formal",
    price: 18000,
    tags: ["chiffon", "sequins", "party"],
    suitableFor: {
      bodyTypes: ["hourglass", "pear", "rectangle", "inverted-triangle"],
      skinTones: ["light", "medium", "tan", "dark", "deep"],
      gender: "female",
      occasions: ["party", "wedding"],
      weather: ["mild", "hot"],
      stylistTip: "Pastel green chiffon is elegant for evening events. The flowy sharara adds volume and grace to your movements."
    }
  },
  {
    id: "6",
    name: "Classic Shalwar Kameez",
    brand: "Alkaram Studio",
    pattern: "Self-Textured",
    description: "A sophisticated charcoal grey self-textured shalwar kameez. Versatile enough for office and evening events.",
    image: "https://images.unsplash.com/photo-1597933534024-164983088719?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1597933534024-164983088719?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Professional",
    price: 5500,
    tags: ["professional", "textured", "versatile"],
    suitableFor: {
      bodyTypes: ["rectangle", "inverted-triangle", "hourglass", "pear", "apple"],
      skinTones: ["light", "medium", "dark", "deep", "tan"],
      gender: "male",
      occasions: ["office", "casual", "university"],
      weather: ["mild", "cold"],
      stylistTip: "Self-textured fabrics add depth without bulk. Charcoal grey is a professional staple that works across all skin tones."
    }
  },
  {
    id: "7",
    name: "Modern Cotton Kurta",
    brand: "Edenrobe",
    pattern: "Minimalist Stripes",
    description: "A contemporary navy blue cotton kurta with subtle vertical stripes. Ideal for university students seeking a modern look.",
    image: "https://images.unsplash.com/photo-1598211686290-a8ef209d8705?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1598211686290-a8ef209d8705?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Casual",
    price: 3200,
    tags: ["modern", "stripes", "university"],
    suitableFor: {
      bodyTypes: ["rectangle", "inverted-triangle", "pear", "apple", "hourglass"],
      skinTones: ["light", "medium", "tan", "dark", "deep"],
      gender: "male",
      occasions: ["university", "casual"],
      weather: ["hot", "mild"],
      stylistTip: "Vertical stripes create a lengthening effect, perfect for university students. Navy blue is a versatile, modern choice."
    }
  },
  {
    id: "8",
    name: "Floral University Kurti",
    brand: "Khaadi",
    pattern: "Digital Floral",
    description: "A lightweight, breathable cotton kurti with vibrant digital floral prints. Perfect for long university days.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Casual",
    price: 2800,
    tags: ["university", "floral", "cotton"],
    suitableFor: {
      bodyTypes: ["pear", "hourglass", "apple", "rectangle", "inverted-triangle"],
      skinTones: ["light", "medium", "tan", "dark", "deep"],
      gender: "female",
      occasions: ["university", "casual"],
      weather: ["hot", "mild"],
      stylistTip: "Digital floral prints are youthful and vibrant. Lightweight cotton is essential for navigating university campuses in heat."
    }
  },
  {
    id: "9",
    name: "Smart Casual Waistcoat Set",
    brand: "J.",
    pattern: "Solid with Contrast Piping",
    description: "A sophisticated navy blue waistcoat paired with a light blue kurta. Ideal for university presentations or semi-formal events.",
    image: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=600&h=800",
    gallery: [
      "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=600&h=800",
      "https://images.unsplash.com/photo-1597933534024-164983088719?auto=format&fit=crop&q=80&w=600&h=800"
    ],
    category: "Semi-Formal",
    price: 8500,
    tags: ["waistcoat", "smart-casual", "university"],
    suitableFor: {
      bodyTypes: ["inverted-triangle", "rectangle", "hourglass", "pear", "apple"],
      skinTones: ["light", "medium", "tan", "dark", "deep"],
      gender: "male",
      occasions: ["university", "office", "casual"],
      weather: ["mild", "cold"],
      stylistTip: "A waistcoat adds a layer of formality and structure. Contrast piping highlights the craftsmanship of the ensemble."
    }
  }
];

export const MOCK_WARDROBE: WardrobeItem[] = [
  { 
    id: "w1", 
    name: "Classic White Shalwar Kameez", 
    image: "https://images.unsplash.com/photo-1597933534024-164983088719?auto=format&fit=crop&q=80&w=400&h=400", 
    category: "Full Suit" 
  },
  { 
    id: "w2", 
    name: "Embroidered Waistcoat", 
    image: "https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&q=80&w=400&h=400", 
    category: "Outerwear" 
  },
  { 
    id: "w3", 
    name: "Silk Dupatta", 
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=400&h=400", 
    category: "Accessories" 
  },
  { 
    id: "w4", 
    name: "Leather Khussa", 
    image: "https://images.unsplash.com/photo-1605763240000-7e93b172d754?auto=format&fit=crop&q=80&w=400&h=400", 
    category: "Footwear" 
  },
];
