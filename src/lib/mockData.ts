export interface Product {
  uniq_id: string;
  title: string;
  brand: string;
  description: string;
  price: string;
  categories: string[];
  images: string[];
  material?: string;
  color?: string;
}

// AI-generated creative descriptions for products
const aiDescriptions: Record<string, string> = {
  "shoe-rack": "Transform your entryway chaos into an organized oasis with this sleek storage solution.",
  "dining-chair": "Where modern elegance meets exceptional comfort for unforgettable dining moments.",
  "doormat": "Make a lasting first impression with this durable, style-forward welcome mat.",
  "tv-tray": "Elevate your casual dining experience with versatile, space-saving functionality.",
  "vanity": "Your daily routine deserves this perfect blend of sophistication and practicality.",
  "bathroom-organizer": "Maximize vertical space while adding contemporary flair to your bathroom.",
  "nightstand": "The perfect bedside companion blending industrial chic with smart storage.",
  "office-chair": "Support your productivity with ergonomic design that doesn't sacrifice style.",
  "towel-bar": "Add a touch of timeless elegance to your bathroom essentials.",
  "wall-mount": "Sleek, secure, and designed to showcase your display with confidence.",
};

// Parse CSV-like data into structured products
export const parseProducts = (): Product[] => {
  return [
    {
      uniq_id: "1",
      title: "GOYMFK Multi-layer Metal Shoe Rack with Hooks",
      brand: "GOYMFK",
      description: "Multiple shoes, coats, hats, and other items. Easy to assemble with all necessary hardware. Versatile for living rooms, bathrooms, hallways.",
      price: "$24.99",
      categories: ["Home & Kitchen", "Storage & Organization"],
      images: ["https://images.unsplash.com/photo-1584622781867-8288a62faf0a?w=400&auto=format&fit=crop"],
      material: "Metal",
      color: "White",
    },
    {
      uniq_id: "2",
      title: "Subrtex Leather Dining Chairs Set of 2",
      brand: "Subrtex",
      description: "Premium dining chairs with elegant leather upholstery and sturdy construction.",
      price: "$189.99",
      categories: ["Home & Kitchen", "Furniture", "Dining Room"],
      images: ["https://images.unsplash.com/photo-1503602642458-232111445657?w=400&auto=format&fit=crop"],
      material: "Leather",
      color: "Black",
    },
    {
      uniq_id: "3",
      title: "MUYETOL Plant Repotting Mat Waterproof",
      brand: "MUYETOL",
      description: "Portable square foldable gardening work mat for indoor plant care.",
      price: "$5.98",
      categories: ["Patio, Lawn & Garden", "Outdoor Décor"],
      images: ["https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&auto=format&fit=crop"],
      material: "Polyethylene",
      color: "Green",
    },
    {
      uniq_id: "4",
      title: "Pickleball Welcome Doormat Absorbent Non-Slip",
      brand: "VEWETOL",
      description: "Decorative doormat with textured surface that absorbs moisture and removes dirt. Low-profile design for high traffic areas.",
      price: "$13.99",
      categories: ["Patio, Lawn & Garden", "Outdoor Décor"],
      images: ["https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&auto=format&fit=crop"],
      material: "Rubber",
      color: "Multi",
    },
    {
      uniq_id: "5",
      title: "JOIN IRON Foldable TV Trays Set of 4",
      brand: "JOIN IRON",
      description: "Set of four folding trays with matching storage rack. Perfect for small spaces.",
      price: "$89.99",
      categories: ["Home & Kitchen", "Furniture"],
      images: ["https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&auto=format&fit=crop"],
      material: "Iron",
      color: "Grey",
    },
    {
      uniq_id: "6",
      title: "LOVMOR 30'' Bathroom Vanity Sink Cabinet",
      brand: "LOVMOR",
      description: "Versatile sink base cabinet with 3 drawers. Moisture-resistant with soft-close doors and adjustable shelves.",
      price: "$299.99",
      categories: ["Home & Kitchen", "Furniture", "Bathroom"],
      images: ["https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400&auto=format&fit=crop"],
      material: "Wood",
      color: "Scotch",
    },
    {
      uniq_id: "7",
      title: "Folews 4-Tier Bathroom Organizer Over Toilet",
      brand: "Folews",
      description: "Freestanding bathroom space saver with adjustable shelves and baskets.",
      price: "$63.99",
      categories: ["Home & Kitchen", "Furniture", "Bathroom"],
      images: ["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&auto=format&fit=crop"],
      color: "Black",
    },
    {
      uniq_id: "8",
      title: "Lerliuo Industrial Nightstand with Drawers",
      brand: "Lerliuo",
      description: "Side table with 2 drawers and open shelf. Steel frame for bedroom or dorm.",
      price: "$39.99",
      categories: ["Home & Kitchen", "Furniture", "Bedroom"],
      images: ["https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&auto=format&fit=crop"],
      material: "Steel",
      color: "Grey/Black",
    },
    {
      uniq_id: "9",
      title: "Boss Office Mid-Back Task Chair",
      brand: "Boss Office Products",
      description: "Ergonomic office chair with lumbar support, adjustable height, and commercial-grade fabric.",
      price: "$149.99",
      categories: ["Home & Kitchen", "Furniture", "Office"],
      images: ["https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&auto=format&fit=crop"],
      material: "Foam",
      color: "Grey",
    },
    {
      uniq_id: "10",
      title: "Kingston Brass Heritage 18\" Towel Bar",
      brand: "Kingston Brass",
      description: "Chic brushed brass towel bar to complement your bathroom design.",
      price: "$32.99",
      categories: ["Tools & Home Improvement", "Hardware"],
      images: ["https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&auto=format&fit=crop"],
      material: "Brass",
      color: "Brushed Brass",
    },
    {
      uniq_id: "11",
      title: "Chief Dual Swing-Arm TV Wall Mount",
      brand: "Chief",
      description: "Professional-grade wall mount for 26-47\" displays with tilt and pivot features.",
      price: "$260.80",
      categories: ["Electronics", "TV Mounts"],
      images: ["https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&auto=format&fit=crop"],
      color: "Black",
    },
    {
      uniq_id: "12",
      title: "DOMYDEVM Nightstand with Charging Station",
      brand: "DOMYDEVM",
      description: "Modern bedside table with USB ports, outlets, and drawer storage.",
      price: "$46.99",
      categories: ["Home & Kitchen", "Furniture", "Bedroom"],
      images: ["https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=400&auto=format&fit=crop"],
      material: "Metal",
      color: "Black",
    },
  ];
};

// Simulate semantic search with AI descriptions
export const searchProducts = (query: string): Array<Product & { aiDescription: string }> => {
  const products = parseProducts();
  const lowerQuery = query.toLowerCase();
  
  // Simple keyword matching (in real app, this would be vector similarity)
  const results = products.filter(product => {
    const searchText = `${product.title} ${product.description} ${product.categories.join(' ')}`.toLowerCase();
    const queryWords = lowerQuery.split(' ');
    return queryWords.some(word => searchText.includes(word));
  });

  // Add AI descriptions
  return results.slice(0, 6).map((product, idx) => ({
    ...product,
    aiDescription: Object.values(aiDescriptions)[idx % Object.values(aiDescriptions).length],
  }));
};
