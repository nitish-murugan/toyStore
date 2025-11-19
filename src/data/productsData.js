// Product and Category Data
export const categories = [
  {
    id: 1,
    name: "AI Educational Toys",
    description: "A new way to learn",
    icon: "🧩",
    color: "#FFD700",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400"
  },
  {
    id: 2,
    name: "Active Play",
    description: "Essential to healthy children",
    icon: "🔶",
    color: "#FF6B35",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400"
  },
  {
    id: 3,
    name: "Learning & Education Play",
    description: "Self-Esteem & Self Confidence",
    icon: "🔴",
    color: "#FF1493",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400"
  },
  {
    id: 4,
    name: "Electronic Learning Toys",
    description: "An interactive fun",
    icon: "🔵",
    color: "#00BFFF",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"
  }
];

export const products = [
  // AI Educational Toys
  {
    id: 1,
    name: "Smart Learning Robot",
    price: 8999.00,
    originalPrice: 12999.00,
    discount: 30,
    category: 1,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500",
    rating: 4.8,
    reviews: 245,
    description: "Interactive AI-powered robot that teaches coding, math, and problem-solving skills through fun games and activities.",
    features: [
      "Voice recognition and response",
      "Programmable movements",
      "Educational games included",
      "Bluetooth connectivity",
      "Rechargeable battery"
    ],
    ageRange: "6-12 years",
    inStock: true
  },
  {
    id: 2,
    name: "Coding Learning Kit",
    price: 5499.00,
    originalPrice: 7999.00,
    discount: 31,
    category: 1,
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500",
    rating: 4.7,
    reviews: 189,
    description: "Complete coding kit for kids to learn programming basics through hands-on projects.",
    features: [
      "30+ coding projects",
      "Visual programming interface",
      "STEM certified",
      "Parent guide included",
      "Compatible with tablets"
    ],
    ageRange: "7-14 years",
    inStock: true
  },
  {
    id: 3,
    name: "AI Voice Assistant Toy",
    price: 6999.00,
    originalPrice: 9999.00,
    discount: 30,
    category: 1,
    image: "https://images.unsplash.com/photo-1531747056595-07f6cbbe10ad?w=500",
    rating: 4.6,
    reviews: 156,
    description: "Smart voice-activated toy that answers questions, tells stories, and helps with homework.",
    features: [
      "1000+ questions database",
      "Story telling mode",
      "Math helper",
      "Parental controls",
      "WiFi enabled"
    ],
    ageRange: "5-10 years",
    inStock: true
  },

  // Active Play
  {
    id: 4,
    name: "Kids Walkie Talkie (3-Piece Set)",
    price: 5400.00,
    originalPrice: 8900.00,
    discount: 40,
    category: 2,
    image: "https://images.unsplash.com/photo-1607434472257-d9f8e57a643d?w=500",
    rating: 4.9,
    reviews: 432,
    description: "Colorful 3-piece walkie talkie set for outdoor adventures and group play.",
    features: [
      "3km range",
      "22 channels",
      "Belt clip included",
      "LED flashlight",
      "Batteries included"
    ],
    ageRange: "4-12 years",
    inStock: true
  },
  {
    id: 5,
    name: "Outdoor Adventure Kit",
    price: 3999.00,
    originalPrice: 5999.00,
    discount: 33,
    category: 2,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500",
    rating: 4.7,
    reviews: 298,
    description: "Complete outdoor exploration kit with binoculars, compass, and nature guide.",
    features: [
      "Real working compass",
      "8x binoculars",
      "Nature identification guide",
      "Backpack included",
      "Durable construction"
    ],
    ageRange: "6-14 years",
    inStock: true
  },
  {
    id: 6,
    name: "Basketball Hoop Set",
    price: 7500.00,
    originalPrice: 10000.00,
    discount: 25,
    category: 2,
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=500",
    rating: 4.8,
    reviews: 367,
    description: "Adjustable height basketball hoop perfect for indoor or outdoor play.",
    features: [
      "Height adjustable 4-6 feet",
      "Stable base",
      "Weather resistant",
      "Basketball included",
      "Easy assembly"
    ],
    ageRange: "3-10 years",
    inStock: true
  },

  // Learning & Education Play
  {
    id: 7,
    name: "Science Experiment Lab",
    price: 4500.00,
    originalPrice: 6500.00,
    discount: 31,
    category: 3,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500",
    rating: 4.9,
    reviews: 521,
    description: "Complete science lab kit with 50+ experiments covering chemistry, physics, and biology.",
    features: [
      "50+ experiments",
      "Safety equipment included",
      "Detailed instruction manual",
      "Educational video access",
      "STEM certified"
    ],
    ageRange: "8-14 years",
    inStock: true
  },
  {
    id: 8,
    name: "Building Blocks Master Set",
    price: 3200.00,
    originalPrice: 4800.00,
    discount: 33,
    category: 3,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500",
    rating: 4.8,
    reviews: 678,
    description: "500-piece building blocks set for creative construction and engineering skills.",
    features: [
      "500 colorful pieces",
      "Compatible with major brands",
      "Instruction booklet",
      "Storage container",
      "Non-toxic materials"
    ],
    ageRange: "4-12 years",
    inStock: true
  },
  {
    id: 9,
    name: "Math Learning Board Game",
    price: 2800.00,
    originalPrice: 3800.00,
    discount: 26,
    category: 3,
    image: "https://images.unsplash.com/photo-1611329857570-f02f340e7378?w=500",
    rating: 4.6,
    reviews: 234,
    description: "Fun board game that makes learning math exciting for kids.",
    features: [
      "Multiple difficulty levels",
      "2-4 players",
      "Covers addition to division",
      "Quick 20-minute games",
      "Travel-friendly"
    ],
    ageRange: "6-10 years",
    inStock: true
  },

  // Electronic Learning Toys
  {
    id: 10,
    name: "LittleLens Kids Camera",
    price: 3100.00,
    originalPrice: 5800.00,
    discount: 45,
    category: 4,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500",
    rating: 4.7,
    reviews: 445,
    description: "Kid-friendly digital camera with fun filters and instant photo printing.",
    features: [
      "12MP camera",
      "Fun photo filters",
      "Video recording",
      "32GB SD card included",
      "Shockproof design"
    ],
    ageRange: "5-12 years",
    inStock: true
  },
  {
    id: 11,
    name: "MP3 Player With Headset",
    price: 5500.00,
    originalPrice: 8200.00,
    discount: 30,
    category: 4,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    rating: 4.8,
    reviews: 389,
    description: "Kid-safe MP3 player with volume control and comfortable headphones.",
    features: [
      "16GB storage",
      "Volume limiting",
      "Bluetooth enabled",
      "20-hour battery",
      "Preloaded songs"
    ],
    ageRange: "6-14 years",
    inStock: true
  },
  {
    id: 12,
    name: "Kid Instant Print Camera",
    price: 9000.00,
    originalPrice: 15700.00,
    discount: 43,
    category: 4,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
    rating: 4.9,
    reviews: 567,
    description: "Instant print camera in fun colors with thermal printing technology.",
    features: [
      "Instant thermal printing",
      "Fun filters & frames",
      "Selfie mirror",
      "Rechargeable",
      "Print paper included"
    ],
    ageRange: "5-13 years",
    inStock: true
  },
  {
    id: 13,
    name: "Electronic Drawing Tablet",
    price: 4200.00,
    originalPrice: 6500.00,
    discount: 35,
    category: 4,
    image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=500",
    rating: 4.7,
    reviews: 312,
    description: "LCD drawing tablet for endless creative fun without waste.",
    features: [
      "10-inch LCD screen",
      "One-button clear",
      "Lock function",
      "Ultra lightweight",
      "Battery included"
    ],
    ageRange: "3-10 years",
    inStock: true
  }
];

// Helper function to get products by category
export const getProductsByCategory = (categoryId) => {
  return products.filter(product => product.category === categoryId);
};

// Helper function to get category by ID
export const getCategoryById = (categoryId) => {
  return categories.find(category => category.id === parseInt(categoryId));
};

// Helper function to get product by ID
export const getProductById = (productId) => {
  return products.find(product => product.id === parseInt(productId));
};
