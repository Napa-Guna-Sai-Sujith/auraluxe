import { Product, Category, Review, Order, PromoCode } from '../types';

export const initialCategories: Category[] = [
  {
    id: 'c1',
    name: 'Teak & Wood Craft',
    slug: 'wood-craft',
    description: 'Handcrafted solid teak furniture, artisan timber carvings, and premium lumber decor.',
    image: 'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=800&q=80',
    iconName: 'Package',
    featured: true,
  },
  {
    id: 'c2',
    name: 'Tech & Electronics',
    slug: 'electronics',
    description: 'Ultra-fast gaming laptops, OLED spatial displays, and professional developer workstations.',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80',
    iconName: 'Cpu',
    featured: true,
  },
  {
    id: 'c3',
    name: 'Audio & Musical',
    slug: 'audio',
    description: 'Audiophile planar monitors, active soundbars, acoustic guitars, and studio microphones.',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    iconName: 'Headphones',
    featured: true,
  },
  {
    id: 'c4',
    name: 'Luxury Watches & Jewellery',
    slug: 'watches',
    description: 'Masterpiece skeleton automatics, Swiss chronographs, and 24K gold plated accessories.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    iconName: 'Watch',
    featured: true,
  },
  {
    id: 'c5',
    name: 'Home & Kitchen Appliances',
    slug: 'home-appliances',
    description: 'Smart AI refrigerators, robotic vacuum cleaners, espresso machines, and chef cookware.',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    iconName: 'Home',
    featured: true,
  },
  {
    id: 'c6',
    name: 'Premium Footwear',
    slug: 'footwear',
    description: 'Carbon-propulsion runners, handcrafted leather Oxford boots, and urban streetwear kicks.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    iconName: 'Footprints',
    featured: true,
  },
  {
    id: 'c7',
    name: 'Fashion & Apparel',
    slug: 'apparel',
    description: 'Heavyweight organic cotton hoodies, tailored silk blazers, and sustainable luxury ethnic wear.',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80',
    iconName: 'Shirt',
    featured: true,
  },
  {
    id: 'c8',
    name: 'Furniture & Sanctuary',
    slug: 'furniture',
    description: 'Ergonomic executive chairs, sculptural walnut desks, velvet recliners, and artisan lamps.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    iconName: 'LayoutGrid',
    featured: true,
  },
  {
    id: 'c9',
    name: 'Sports, Fitness & Outdoors',
    slug: 'sports',
    description: 'English willow cricket bats, carbon tennis racquets, adjustable dumbbells, and camp gear.',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80',
    iconName: 'TrendingUp',
    featured: false,
  },
  {
    id: 'c10',
    name: 'Automotive & Custom Parts',
    slug: 'automotive',
    description: 'Ceramic protective coatings, premium alloy rims, LED headlights, and riding helmets.',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
    iconName: 'Zap',
    featured: false,
  },
  {
    id: 'c11',
    name: 'Industrial & Hardware',
    slug: 'industrial',
    description: 'Heavy-duty power drills, precision laser measurement kits, and hardened steel toolboxes.',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80',
    iconName: 'Truck',
    featured: false,
  },
  {
    id: 'c12',
    name: 'Beauty, Cosmetics & Wellness',
    slug: 'beauty',
    description: 'Organic Himalayan skincare, botanical essential oils, and professional grooming kits.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    iconName: 'Sparkles',
    featured: false,
  },
  {
    id: 'c13',
    name: 'Books, Collectibles & Gaming',
    slug: 'books-gaming',
    description: 'Limited edition graphic novels, collector action statues, and wireless VR accessories.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
    iconName: 'ShoppingBag',
    featured: false,
  },
  {
    id: 'c14',
    name: 'Gourmet & Organic Tea',
    slug: 'gourmet',
    description: 'Artisan Darjeeling first flush teas, pure saffron threads, and wild forest honey.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    iconName: 'Package',
    featured: false,
  }
];

export const initialProducts: Product[] = [
  // 1. Teak & Wood Craft
  {
    id: 'p-wood-1',
    name: 'Royal Teak Heritage Console Table',
    tagline: 'Hand-carved from seasoned 50-year-old Indian Teakwood with brass inlays.',
    description: 'A masterpiece of carpentry. Designed by master artisans in Saharanpur, this stunning console table showcases deep floral carvings and flawless grain patterns. Treated with natural beeswax for a lifetime of heirloom durability.',
    price: 38500,
    originalPrice: 45000,
    rating: 4.9,
    reviewsCount: 64,
    category: 'wood-craft',
    image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=1000&q=80'
    ],
    brand: 'Artisan Timber Heritage',
    inStock: true,
    stockQuantity: 12,
    featured: true,
    isNew: true,
    tags: ['Wood', 'Teak', 'Furniture', 'Handcrafted'],
    salesCount: 48,
    availableColors: [
      { name: 'Natural Honey Teak', hex: '#A66A38' },
      { name: 'Dark Walnut Finish', hex: '#5C3A21' }
    ],
    specs: [
      { key: 'Material', value: '100% Solid Indian Teakwood' },
      { key: 'Dimensions', value: 'L: 120cm x W: 45cm x H: 85cm' },
      { key: 'Weight', value: '38 Kg' },
      { key: 'Warranty', value: '10 Years Lifetime Structural Guarantee' }
    ]
  },
  {
    id: 'p-wood-2',
    name: 'Himalayan Sheesham Wood Dining Set (6 Seater)',
    tagline: 'Robust solid Sheesham dining table with upholstered ergonomic wooden chairs.',
    description: 'Transform your dining room into a palace of warmth. Built from kiln-dried Himalayan Rosewood (Sheesham), known for its exceptional density and spectacular dual-tone wood grains.',
    price: 64999,
    originalPrice: 78000,
    rating: 4.8,
    reviewsCount: 112,
    category: 'wood-craft',
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80',
    brand: 'Royal Wood Sanctuary',
    inStock: true,
    stockQuantity: 8,
    featured: true,
    tags: ['Wood', 'Sheesham', 'Dining Table', 'Furniture'],
    salesCount: 89,
    availableColors: [
      { name: 'Provincial Teak', hex: '#8E5935' },
      { name: 'Chestnut Sheesham', hex: '#4A2810' }
    ],
    specs: [
      { key: 'Wood Type', value: 'Premium Grade A Sheesham Rosewood' },
      { key: 'Seating Capacity', value: '6 Adults Easily' },
      { key: 'Table Size', value: '160cm x 90cm' }
    ]
  },
  {
    id: 'p-wood-3',
    name: 'Olive Wood Handcrafted Olive & Cheese Slab',
    tagline: 'Live edge rustic serving board carved from solitary Mediterranean olive trees.',
    description: 'Every single cheese and charcuterie board is completely unique, possessing mesmerizing swirling wood patterns and natural raw bark edges. Fully food-safe and conditioned with organic coconut oil.',
    price: 3499,
    originalPrice: 4299,
    rating: 4.9,
    reviewsCount: 310,
    category: 'wood-craft',
    image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1000&q=80',
    brand: 'Artisan Timber Heritage',
    inStock: true,
    stockQuantity: 45,
    featured: false,
    tags: ['Wood', 'Kitchenware', 'Serving Board', 'Live Edge'],
    salesCount: 520,
    specs: [
      { key: 'Material', value: 'Solid Wild Olive Wood' },
      { key: 'Finish', value: 'Organic Beeswax & Food-Grade Mineral Oil' }
    ]
  },

  // 2. Tech & Electronics
  {
    id: 'p-tech-1',
    name: 'AuraLuxe Cyber 8K OLED Studio Display',
    tagline: 'Flawless 100% DCI-P3 color precision with true-black contrast ratio.',
    description: 'Step into uncompromising visual clarity. Featuring a custom 32-inch 8K micro-OLED panel, thunderbolt 4 hub capabilities, and a solid milled aluminum adjustable pro stand. Perfect for color grading and software engineering.',
    price: 185000,
    originalPrice: 210000,
    rating: 4.9,
    reviewsCount: 94,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1000&q=80',
    brand: 'AuraLuxe Tech Labs',
    inStock: true,
    stockQuantity: 15,
    featured: true,
    isNew: true,
    tags: ['8K', 'OLED', 'Monitor', 'Workstation'],
    salesCount: 62,
    specs: [
      { key: 'Resolution', value: '7680 x 4320 (8K Ultra High Definition)' },
      { key: 'Refresh Rate', value: '144Hz Pro-Motion' },
      { key: 'Color Gamut', value: '99.5% Adobe RGB / 100% DCI-P3' }
    ]
  },
  {
    id: 'p-tech-2',
    name: 'Zenith Octa-Max AI Creator Laptop (32GB RAM)',
    tagline: 'Ultra-thin aerospace aluminum unibody packed with RTX 4080 graphics.',
    description: 'Designed for elite developers, 3D modellers, and data scientists. Boot heavy AI models and compile complex repositories in seconds with 2TB NVMe Gen4 SSD storage and a crystalline 16-inch Mini-LED 165Hz display.',
    price: 149999,
    originalPrice: 165000,
    rating: 4.8,
    reviewsCount: 204,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
    brand: 'Zenith Systems',
    inStock: true,
    stockQuantity: 22,
    featured: true,
    tags: ['Laptop', 'Creator', 'RTX 4080', '32GB RAM'],
    salesCount: 310,
    availableColors: [
      { name: 'Space Gunmetal', hex: '#334155' },
      { name: 'Titanium Silver', hex: '#CBD5E1' }
    ]
  },

  // 3. Audio & Musical
  {
    id: 'p-aud-1',
    name: 'Acoustic Horizon Max Wireless Audiophile Headphones',
    tagline: 'Custom 40mm planar magnetic drivers with dual hybrid active noise cancellation.',
    description: 'Lose yourself in immaculate acoustic separation. The Horizon Max delivers visceral sub-bass and euphoric crystalline highs without any distortion. Features 45 hours of battery life and plush lambskin memory foam ear pads.',
    price: 32499,
    originalPrice: 38999,
    rating: 4.9,
    reviewsCount: 318,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    additionalImages: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000&q=80'
    ],
    brand: 'Acoustic Labs',
    inStock: true,
    stockQuantity: 50,
    featured: true,
    tags: ['Wireless', 'Audiophile', 'Planar Magnetic', 'ANC'],
    salesCount: 780,
    availableColors: [
      { name: 'Obsidian Matte Black', hex: '#1C1C1C' },
      { name: 'Midnight Navy Blue', hex: '#0F172A' },
      { name: 'Rose Gold Luxe', hex: '#E1B382' }
    ]
  },
  {
    id: 'p-aud-2',
    name: 'Cordoba Master Series Acoustic Guitar',
    tagline: 'Handcrafted solid Canadian cedar top with solid Indian Rosewood back and sides.',
    description: 'An absolute masterpiece of acoustic lutherie. Produces deep, resonant, singing overtones perfect for both fingerstyle concert mastery and passionate strumming. Comes with a velvet-lined hardshell humidity case.',
    price: 42000,
    originalPrice: 48500,
    rating: 4.8,
    reviewsCount: 88,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1000&q=80',
    brand: 'Cordoba Lutherie',
    inStock: true,
    stockQuantity: 10,
    featured: false,
    tags: ['Musical Instruments', 'Acoustic Guitar', 'Rosewood', 'Cedar'],
    salesCount: 34
  },

  // 4. Watches & Jewellery
  {
    id: 'p-wat-1',
    name: 'Chronos Grandmaster Skeleton Swiss Automatic',
    tagline: 'A Swiss-engineered mechanical masterpiece exhibiting the internal heartbeat.',
    description: 'Where haute horlogerie meets contemporary architecture. Encased in surgical-grade 316L stainless steel with double domed anti-reflective sapphire crystals. Powered by a self-winding 28-jewel Swiss automatic movement.',
    price: 85000,
    originalPrice: 105000,
    rating: 4.9,
    reviewsCount: 76,
    category: 'watches',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80',
    brand: 'Chronos Geneve',
    inStock: true,
    stockQuantity: 14,
    featured: true,
    isNew: true,
    tags: ['Luxury Watch', 'Automatic', 'Swiss', 'Skeleton'],
    salesCount: 51
  },

  // 5. Home & Kitchen Appliances
  {
    id: 'p-app-1',
    name: 'ChefPro Barista Ultra Espresso Machine & Grinder',
    tagline: 'Dual boiler PID temperature control with integrated conical burr grinder.',
    description: 'Extract the absolute perfect coffee shop espresso shot right in your kitchen. Features professional 58mm commercial portafilter handles, powerful micro-foam steam wands for latte art, and customizable pre-infusion profiles.',
    price: 54999,
    originalPrice: 62000,
    rating: 4.8,
    reviewsCount: 145,
    category: 'home-appliances',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1000&q=80',
    brand: 'Barista Sanctuary',
    inStock: true,
    stockQuantity: 18,
    featured: true,
    tags: ['Espresso', 'Coffee Machine', 'Kitchen', 'Smart Appliance'],
    salesCount: 120
  },

  // 6. Premium Footwear
  {
    id: 'p-foot-1',
    name: 'AeroGlide Ultra Velocity Urban Sneakers',
    tagline: 'Infused carbon fiber propulsion plate engineered for effortless city runners.',
    description: 'Experience true weightless levitation. Combines our proprietary cloud-foam responsive midsole with an elite kinetic propulsion carbon plate. The bio-knit breathable upper cradles your foot perfectly.',
    price: 11999,
    originalPrice: 14999,
    rating: 4.7,
    reviewsCount: 420,
    category: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
    brand: 'Velocity Sports',
    inStock: true,
    stockQuantity: 85,
    featured: true,
    tags: ['Running', 'Sneakers', 'Carbon Plate', 'Streetwear'],
    salesCount: 950,
    availableSizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    availableColors: [
      { name: 'Crimson Flame', hex: '#DC2626' },
      { name: 'Cyber Neon Yellow', hex: '#EAB308' },
      { name: 'Stealth Black', hex: '#0F172A' }
    ]
  },

  // 7. Fashion & Apparel
  {
    id: 'p-fash-1',
    name: 'Nordic Artisan Organic Heavyweight Cotton Hoodie',
    tagline: 'Custom-milled 500gsm organic French terry cotton for unblemished comfort.',
    description: 'The definitive luxury street essential. Cut and sewn from certified organic ultra-heavyweight cotton. Features dropped shoulders, a double-lined architectural oversized hood, and reinforced flatlock stitching.',
    price: 4999,
    originalPrice: 5999,
    rating: 4.8,
    reviewsCount: 180,
    category: 'apparel',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80',
    brand: 'Nordic Heritage',
    inStock: true,
    stockQuantity: 65,
    featured: true,
    tags: ['Organic', 'Hoodie', 'Streetwear', 'Heavyweight'],
    salesCount: 412,
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    availableColors: [
      { name: 'Heather Slate Grey', hex: '#94A3B8' },
      { name: 'Earthy Forest Olive', hex: '#334155' }
    ]
  },

  // 8. Furniture & Sanctuary
  {
    id: 'p-furn-1',
    name: 'Lumina Arch Halo Walnut Executive Lamp',
    tagline: 'Sculptural warm LED gallery lighting with integrated 15W Qi wireless charger.',
    description: 'An exquisite piece of functional art for your executive desk or bedside table. Handcrafted from solid American Walnut and solid brass, casting an eye-soothing 2700K sunset ambient glow.',
    price: 14500,
    originalPrice: 17000,
    rating: 4.9,
    reviewsCount: 92,
    category: 'furniture',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    brand: 'Sanctuary Design',
    inStock: true,
    stockQuantity: 28,
    featured: false,
    tags: ['Lamp', 'Furniture', 'Walnut', 'Wireless Charger'],
    salesCount: 88
  },

  // 9. Sports, Fitness & Outdoors
  {
    id: 'p-sport-1',
    name: 'Emperor Grade 1 English Willow Professional Cricket Bat',
    tagline: 'Perfect balance and explosive sweet spot engineered for elite match performance.',
    description: 'Handpicked Grade 1 premium unbleached English Willow with 10-12 dead straight grains. Features a custom semi-oval multi-piece cane handle with triple rubber inserts for shock absorption.',
    price: 26500,
    originalPrice: 32000,
    rating: 4.9,
    reviewsCount: 54,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1000&q=80',
    brand: 'Emperor Sports',
    inStock: true,
    stockQuantity: 15,
    featured: false,
    tags: ['Cricket', 'English Willow', 'Sports Equipment'],
    salesCount: 29
  },

  // 10. Automotive & Custom Parts
  {
    id: 'p-auto-1',
    name: 'ArmorLuxe 9H Diamond Ceramic Car Coating Kit',
    tagline: 'Extreme hydrophobic gloss armor protecting vehicle paint for up to 5 years.',
    description: 'Shield your prized luxury sedan or SUV from UV rays, acid rain, bird droppings, and microscopic swirl scratches. Produces an incredibly deep mirror-like candy gloss finish.',
    price: 4499,
    originalPrice: 5999,
    rating: 4.8,
    reviewsCount: 210,
    category: 'automotive',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=80',
    brand: 'Armor Automotive',
    inStock: true,
    stockQuantity: 90,
    featured: false,
    tags: ['Automotive', 'Car Care', 'Ceramic Coating'],
    salesCount: 310
  },

  // 11. Industrial & Hardware
  {
    id: 'p-ind-1',
    name: 'TitanForce 20V Brushless Cordless Hammer Drill Kit',
    tagline: 'Professional high-torque brushless motor with 2x 4.0Ah Lithium batteries.',
    description: 'The absolute undisputed king of the construction site. Delivers 85Nm of maximum torque with a robust all-metal ratcheting chuck. Powers through hardened concrete, structural steel, and thick oak effortlessly.',
    price: 16999,
    originalPrice: 19999,
    rating: 4.9,
    reviewsCount: 168,
    category: 'industrial',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1000&q=80',
    brand: 'Titan Force Tools',
    inStock: true,
    stockQuantity: 40,
    featured: false,
    tags: ['Power Tools', 'Drill', 'Industrial', 'Hardware'],
    salesCount: 185
  },

  // 12. Beauty, Cosmetics & Wellness
  {
    id: 'p-beau-1',
    name: 'Himalayan Kumkumadi Golden Radiance Face Elixir',
    tagline: 'Infused with authentic Kashmiri Saffron, sandalwood, and 26 botanical herbs.',
    description: 'An ancient Ayurvedic miracle oil reformulated for modern executive skincare routines. Visibly improves skin barrier health, clears blemishes, and unearths an impeccable youthful natural radiance.',
    price: 2499,
    originalPrice: 2999,
    rating: 4.8,
    reviewsCount: 390,
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80',
    brand: 'Himalayan Botanique',
    inStock: true,
    stockQuantity: 120,
    featured: false,
    tags: ['Beauty', 'Skincare', 'Ayurvedic', 'Saffron'],
    salesCount: 640
  },

  // 13. Books, Collectibles & Gaming
  {
    id: 'p-book-1',
    name: 'Cybernetic Odyssey Limited Edition Collector Box Set',
    tagline: 'Hardcover embossed graphic novels set with metallic bookmark and art prints.',
    description: 'A breathtaking speculative fiction masterpiece written by visionary authors and illustrated by world-renowned concept artists. Individually numbered and autographed.',
    price: 5499,
    originalPrice: 6500,
    rating: 5.0,
    reviewsCount: 42,
    category: 'books-gaming',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80',
    brand: 'Odyssey Press',
    inStock: true,
    stockQuantity: 25,
    featured: false,
    tags: ['Books', 'Comics', 'Collector Set', 'Gaming'],
    salesCount: 82
  },

  // 14. Gourmet & Organic Tea
  {
    id: 'p-gour-1',
    name: 'Imperial Darjeeling First Flush Moonlight White Tea',
    tagline: 'Plucked exclusively during the crisp spring dawn at 6000ft Himalayan elevations.',
    description: 'Highly prized by elite tea connoisseurs around the world. Possesses intoxicating floral aromas of wild orchids, muscatel grapes, and sweet forest nectar. Packed in a sealed airtight brass caddy.',
    price: 3200,
    originalPrice: 3800,
    rating: 4.9,
    reviewsCount: 118,
    category: 'gourmet',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1000&q=80',
    brand: 'Royal Darjeeling',
    inStock: true,
    stockQuantity: 75,
    featured: false,
    tags: ['Gourmet', 'Tea', 'Organic', 'Darjeeling'],
    salesCount: 195
  }
];

export const initialReviews: Review[] = [
  {
    id: 'r1',
    productId: 'p-wood-1',
    userName: 'Rajesh Singhania',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'The solid Teak console table is an absolute jewel in our Mumbai living room! The craftsmanship is spectacular and the wood grain feels so luxurious. Unmatched Saharanpur heritage.',
    date: '2026-02-14',
    verified: true,
  },
  {
    id: 'r2',
    productId: 'p-tech-1',
    userName: 'Priya Swaminathan',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'Using the Cyber 8K OLED monitor for our studio color grading pipelines. Absolutely flawless black levels and contrast. Fast delivery right to Bangalore.',
    date: '2026-02-01',
    verified: true,
  },
  {
    id: 'r3',
    productId: 'p-foot-1',
    userName: 'Kabir Malhotra',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'The kinetic carbon plate gives incredible momentum on morning runs around Marine Drive. Highly recommend!',
    date: '2026-01-28',
    verified: true,
  }
];

export const initialOrders: Order[] = [
  {
    id: 'ORD-849201',
    customerName: 'Ananya Birla',
    email: 'ananya.b@luxeholdings.in',
    phone: '+91 98201 23456',
    address: {
      street: '18 Prithvi Raj Road, Lutyens Zone',
      city: 'New Delhi',
      state: 'Delhi',
      zipCode: '110011',
      country: 'India',
    },
    items: [
      {
        productId: 'p-wood-1',
        productName: 'Royal Teak Heritage Console Table',
        price: 38500,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
        selectedColor: 'Natural Honey Teak',
      },
      {
        productId: 'p-aud-1',
        productName: 'Acoustic Horizon Max Wireless Audiophile Headphones',
        price: 32499,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
        selectedColor: 'Obsidian Matte Black',
      }
    ],
    subtotal: 70999,
    shippingFee: 0,
    discount: 7100,
    total: 63899,
    paymentMethod: 'Credit Card',
    status: 'Delivered',
    date: '2026-02-15 14:32',
    trackingNumber: 'BLUEDART-99281039482',
  },
  {
    id: 'ORD-731902',
    customerName: 'Vikramaditya Roy',
    email: 'vikram@roy-architects.com',
    phone: '+91 98300 89101',
    address: {
      street: '42 Ballygunge Circular Road, Apt 7B',
      city: 'Kolkata',
      state: 'West Bengal',
      zipCode: '700019',
      country: 'India',
    },
    items: [
      {
        productId: 'p-wood-2',
        productName: 'Himalayan Sheesham Wood Dining Set (6 Seater)',
        price: 64999,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80',
        selectedColor: 'Provincial Teak',
      }
    ],
    subtotal: 64999,
    shippingFee: 0,
    discount: 0,
    total: 64999,
    paymentMethod: 'Credit Card',
    status: 'Shipped',
    date: '2026-02-16 09:15',
    trackingNumber: 'DELHIVERY-3301928491',
  }
];

export const initialPromoCodes: PromoCode[] = [
  {
    code: 'AURA10',
    discountPercent: 10,
    active: true,
    description: '10% Off your entire executive INR order',
  },
  {
    code: 'VIPLUXE',
    discountPercent: 20,
    active: true,
    description: '20% Off for Royal Club VIP Members',
  },
  {
    code: 'START50',
    discountPercent: 50,
    active: true,
    description: '50% Massive Opening Celebration Discount',
  }
];
