import { Product, Recipe, Review } from "../types";

export const IMAGE_PATHS = {
  heroBanner: "/src/assets/images/umafrika_hero_banner_1782755794738.jpg",
  bowls: "/src/assets/images/umafrika_bowls_1782755809615.jpg",
};

export const CATEGORIES = [
  {
    name: "Spices & Seasonings",
    slug: "spices-seasonings",
    description: "Premium single-origin powders and expertly curated culinary blends designed to bring warmth and authentic flavour to your dishes.",
    icon: "Flame"
  },
  {
    name: "Herbs & Leaves",
    slug: "herbs-leaves",
    description: "Sun-dried organic leaves and traditional green herbs, carefully selected to preserve maximum aroma and essential oils.",
    icon: "Leaf"
  },
  {
    name: "Seeds & Superfoods",
    slug: "seeds-superfoods",
    description: "Nutritious, high-potency seeds and adaptogens used for generations in traditional wellness practices.",
    icon: "Sparkles"
  },
  {
    name: "Wellness Teas & Flowers",
    slug: "wellness-teas",
    description: "Soothing and restorative herbal teas and dried flowers, perfect for daily rejuvenation and calm.",
    icon: "Coffee"
  },
  {
    name: "Salts",
    slug: "salts",
    description: "Pristine, mineral-rich Himalayan pink salt in coarse and fine varieties for seasoning and cooking.",
    icon: "Waves"
  }
];

export const PRODUCTS: Product[] = [
  // --- COLUMN 1 PRODUCTS ---
  {
    id: "ashwagandha-100g",
    name: "Ashwanganda Powder",
    size: "100g",
    price: 35,
    category: "Seeds & Superfoods",
    description: "A highly regarded adaptogenic root powder widely used to support stress relief, vitality, and natural mental clarity.",
    benefits: ["Supports stress management", "Boosts natural energy", "Promotes rest and relaxation"],
    color: "amber",
    badge: "Adaptogen",
    featured: true
  },
  {
    id: "basil-20g",
    name: "Basil Leaves",
    size: "20g",
    price: 13,
    category: "Herbs & Leaves",
    description: "Aromatic dried basil leaves with a sweet, warm, and slightly peppery taste. Perfect for pasta, tomato dishes, and marinades.",
    benefits: ["Rich in antioxidants", "Enhances Mediterranean dishes", "Sourced from local organic farms"],
    color: "emerald"
  },
  {
    id: "bay-leaves-15g",
    name: "Bay Leaves",
    size: "15g",
    price: 13,
    category: "Herbs & Leaves",
    description: "Whole sun-dried bay leaves that release a subtle woodsy flavour and complex aroma when slow-cooked in stews, soups, and curries.",
    benefits: ["Adds deep savory complexity", "Ideal for slow-cooked stews and soups", "Naturally insect-repellent in pantries"],
    color: "emerald"
  },
  {
    id: "bbq-spice-85g",
    name: "BBQ Spice",
    size: "85g",
    price: 15,
    category: "Spices & Seasonings",
    description: "A bold, smoky blend of paprika, garlic, onion, and spices designed to give an authentic South African barbecue grill flavour.",
    benefits: ["Rich smoky profile", "Excellent rub for meats & chicken", "Great on roasted potatoes"],
    color: "rose",
    badge: "Bestseller",
    featured: true
  },
  {
    id: "black-pepper-40g",
    name: "Black Pepper",
    size: "40g",
    price: 13,
    category: "Spices & Seasonings",
    description: "Premium ground black pepper offering a sharp, pungent aroma and clean, fiery bite to any culinary creation.",
    benefits: ["Pungent heat & clean flavor", "Improves nutrient absorption", "Kitchen essential"],
    color: "stone"
  },
  {
    id: "braai-spice-85g",
    name: "Braai Spice",
    size: "85g",
    price: 13,
    category: "Spices & Seasonings",
    description: "The ultimate seasoning for a traditional South African braai. A robust, aromatic blend that perfectly caramelizes on the grill.",
    benefits: ["Traditional open-fire taste", "Savoury and herbaceous", "Perfect for chops, steaks, and boerewors"],
    color: "rose",
    badge: "Heritage",
    featured: true
  },
  {
    id: "chamomile-hibiscus-20g",
    name: "Chamomile & Hibiscus Mix",
    size: "20g",
    price: 15,
    category: "Wellness Teas & Flowers",
    description: "A delightful, visual, and soothing herbal infusion combining calming chamomile blossoms with the tart, ruby-red zest of hibiscus.",
    benefits: ["Promotes sound sleep", "Rich in vitamin C", "Delicious hot or iced"],
    color: "red",
    badge: "Staff Pick"
  },
  {
    id: "chamomile-flowers-20g",
    name: "Chamomile Flowers",
    size: "20g",
    price: 15,
    category: "Wellness Teas & Flowers",
    description: "Whole, premium chamomile flower buds that brew a fragrant, golden tea with subtle notes of apple and honey, perfect for bedtime.",
    benefits: ["Calms the nervous system", "Supports digestive comfort", "Pure and caffeine-free"],
    color: "amber"
  },
  {
    id: "chia-seeds-50g",
    name: "Chia Seeds",
    size: "50g",
    price: 30,
    category: "Seeds & Superfoods",
    description: "Tiny, mineral-rich nutrient powerhouses loaded with omega-3 fatty acids, fiber, and plant-based protein. Ideal for oatmeal and puddings.",
    benefits: ["High in soluble fiber", "Supercharged with Omega-3", "Aids sustained hydration"],
    color: "stone"
  },
  {
    id: "chilli-powder-35g",
    name: "Chilli Powder",
    size: "35g",
    price: 13,
    category: "Spices & Seasonings",
    description: "Pure, finely ground dried red chillies of medium heat. Adds a brilliant red color and an exciting kick of warmth to your recipes.",
    benefits: ["Vibrant medium-hot heat", "Boosts metabolism", "Perfect for spicy curries and sauces"],
    color: "red"
  },
  {
    id: "cinnamon-powder-50g",
    name: "Cinnamon Powder",
    size: "50g",
    price: 15,
    category: "Spices & Seasonings",
    description: "Sweet, woody, and comforting ground cinnamon. Elevates baking, morning porridges, sweet potato bakes, and Moroccan tagines.",
    benefits: ["Supports healthy blood sugar levels", "Warm comforting aroma", "Premium aromatic quality"],
    color: "amber"
  },
  {
    id: "cinnamon-sticks-40g",
    name: "Cinnamon Sticks",
    size: "40g",
    price: 15,
    category: "Spices & Seasonings",
    description: "Whole rolled cinnamon barks, beautiful and aromatic. Slowly infuses a sweet spice flavour into mulled wines, stews, and rice dishes.",
    benefits: ["Slow-releasing deep sweet spice", "Perfect for stewed fruit and compote", "Decorative and aromatic"],
    color: "amber"
  },
  {
    id: "cloves-whole-25g",
    name: "Cloves Whole",
    size: "25g",
    price: 12,
    category: "Spices & Seasonings",
    description: "Highly aromatic dried whole cloves. Yields a deeply warm, sweet, and pungent punch. Ideal for spice bags, pickling, and roasted hams.",
    benefits: ["Deeply intense warming flavor", "Rich in antimicrobial compounds", "Classic holiday baking spice"],
    color: "amber"
  },
  {
    id: "cumin-ground-50g",
    name: "Cumin Ground",
    size: "50g",
    price: 15,
    category: "Spices & Seasonings",
    description: "Finely ground cumin seeds (Jeera) delivering a highly aromatic, earthy, nut-like, and warm flavor. An essential building block for curries.",
    benefits: ["Essential curry backbone", "Aids healthy digestion", "Earthy and citrusy undertones"],
    color: "stone"
  },
  {
    id: "cumin-seeds-50g",
    name: "Cumin Seeds",
    size: "50g",
    price: 13,
    category: "Spices & Seasonings",
    description: "Whole cumin seeds, perfect for tempering in hot oil at the beginning of cooking to release their full, nutty, and highly aromatic profile.",
    benefits: ["Unlocks intense flavor when toasted", "Traditional tempering spice", "High iron content"],
    color: "stone"
  },

  // --- COLUMN 2 PRODUCTS ---
  {
    id: "diabetes-spice-mix-50g",
    name: "Diabetes Spice Mix",
    size: "50g",
    price: 25,
    category: "Seeds & Superfoods",
    description: "A proprietary herbal support blend featuring cinnamon, fenugreek, and helper botanicals traditionally used to support metabolism.",
    benefits: ["Traditionally used for glycemic support", "100% natural herbal ingredients", "Pleasant, warm herbaceous flavor"],
    color: "emerald",
    badge: "Wellness",
    featured: true
  },
  {
    id: "fennel-seeds-50g",
    name: "Fennel Seeds",
    size: "50g",
    price: 15,
    category: "Seeds & Superfoods",
    description: "Sweet, liquorice-flavoured whole seeds. Highly beneficial when consumed as a post-meal digestif or cooked with pork, fish, and bread.",
    benefits: ["Relieves bloating and supports digestion", "Sweet aniseed flavor profile", "Perfect for roasting meats and root veggies"],
    color: "emerald"
  },
  {
    id: "fenugreek-seeds-50g",
    name: "Fenugreek Seeds",
    size: "50g",
    price: 12,
    category: "Seeds & Superfoods",
    description: "Earthy, slightly bitter whole seeds that develop a beautiful maple-syrup aroma and savory caramel note when roasted gently.",
    benefits: ["Traditional health adaptogen", "Integral to authentic pickle and curry powders", "Supports healthy lactation"],
    color: "amber"
  },
  {
    id: "fish-spice-85g",
    name: "Fish Spice",
    size: "85g",
    price: 15,
    category: "Spices & Seasonings",
    description: "A delicate, zesty seasoning mix with dill, lemon notes, garlic, and gentle herbs to perfectly complement pan-fried or grilled fish.",
    benefits: ["Bright, herbal, and zesty", "Enhances all white fish and seafood", "Clean finish without overpower"],
    color: "emerald"
  },
  {
    id: "flaxseed-50g",
    name: "Flaxseed",
    size: "50g",
    price: 15,
    category: "Seeds & Superfoods",
    description: "Whole golden flaxseed (linseed), rich in dietary fiber, lignans, and essential Omega-3 fatty acids. Adds a mild nutty crunch.",
    benefits: ["Excellent source of dietary fiber", "Plant Omega-3 fats", "Perfect for sprinkle on salads & bakes"],
    color: "amber"
  },
  {
    id: "ginger-powder-50g",
    name: "Ginger Powder",
    size: "50g",
    price: 15,
    category: "Spices & Seasonings",
    description: "Zesty, warming, and pungent ground ginger root. Excellent for spicy gingerbreads, wellness tea blends, stir-fries, and marinades.",
    benefits: ["Relieves nausea and warms digestion", "Sharp sweet-spicy kick", "Premium organic ground root"],
    color: "amber"
  },
  {
    id: "guava-leaves-20g",
    name: "Guava Leaves",
    size: "20g",
    price: 15,
    category: "Herbs & Leaves",
    description: "Dried whole guava leaves. Revered in traditional African wellness to brew a cleansing herbal tea known for its potent antioxidant power.",
    benefits: ["Brew as cleansing tea", "Supports healthy blood sugar and gut comfort", "Rich in polyphenols and flavonoids"],
    color: "emerald",
    badge: "Traditional"
  },
  {
    id: "guava-leaves-powder-50g",
    name: "Guava Leaves Powder",
    size: "50g",
    price: 25,
    category: "Herbs & Leaves",
    description: "Finely ground guava leaves. Provides a concentrated form of guava leaf wellness, perfect for stirring into warm water or smoothies.",
    benefits: ["High bio-availability", "Powerful antioxidant support", "Quick and easy wellness brewing"],
    color: "emerald"
  },
  {
    id: "hibiscus-flowers-20g",
    name: "Hibiscus Flowers",
    size: "20g",
    price: 15,
    category: "Wellness Teas & Flowers",
    description: "Whole dried hibiscus calyces. Produces a stunning ruby-red herbal infusion with a delightfully tart, cranberry-like taste. Enjoy hot or cold.",
    benefits: ["Helps maintain healthy blood pressure", "Full of skin-loving antioxidants", "Naturally caffeine-free refresh"],
    color: "red"
  },
  {
    id: "himalayan-salt-coarse-100g",
    name: "Himalayan Pink Salt Coarse",
    size: "100g",
    price: 6,
    category: "Salts",
    description: "Pure, hand-harvested pink mineral salt crystals. Excellent for salt grinders, locking in juices on barbecues and seasoning at the table.",
    benefits: ["Contains 84 trace minerals", "Unprocessed pure mineral salt", "Beautiful pink presentation"],
    color: "stone"
  },
  {
    id: "himalayan-salt-coarse-1kg",
    name: "Himalayan Pink Salt Coarse (Bulk)",
    size: "1kg",
    price: 45,
    category: "Salts",
    description: "Bulk pack of coarse pink salt crystals. Exceptional value for high-volume seasoning, pickling, curing, and gourmet cooking.",
    benefits: ["Bulk saving size", "Mineral-rich and unrefined", "Great for home preserving and grills"],
    color: "stone"
  },
  {
    id: "himalayan-salt-fine-1kg",
    name: "Himalayan Pink Salt Fine (Bulk)",
    size: "1kg",
    price: 45,
    category: "Salts",
    description: "Finely ground Himalayan pink salt in a convenient bulk bag. Replaces standard table salt with a much cleaner, mineral-rich option.",
    benefits: ["Dissolves quickly for baking and cooking", "100% natural pink minerals", "Perfect kitchen staple"],
    color: "stone"
  },
  {
    id: "kilonji-powder-50g",
    name: "Kilonji Powder",
    size: "50g",
    price: 25,
    category: "Seeds & Superfoods",
    description: "Ground black cumin (Nigella Sativa) seeds, also known as Kalonji. Famed as 'the seed of blessing' for comprehensive health support.",
    benefits: ["Highly active Nigellone and Thymoquinone", "Powerful immunity booster", "Peppery, slightly bitter earthy notes"],
    color: "stone",
    badge: "Remedy"
  },
  {
    id: "kilonji-seeds-50g",
    name: "Kilonji Seeds",
    size: "50g",
    price: 25,
    category: "Seeds & Superfoods",
    description: "Whole black seed (Nigella Sativa). Has a unique aroma resembling oregano and onion. Perfect for sprinkling over flatbreads and curries.",
    benefits: ["Traditional cure-all seed", "Provides rich, crunchy aromatics", "Supports immune and respiratory system"],
    color: "stone"
  },
  {
    id: "masala-hot-85g",
    name: "Masala Hot",
    size: "85g",
    price: 15,
    category: "Spices & Seasonings",
    description: "An authentic, high-heat spice blend featuring roasted coriander, cumin, chilli, and aromatic spices. Delivers deep colour and explosive heat.",
    benefits: ["Fiery and deeply complex", "Rich South African Durban style profile", "Great for curries, breyani, and stews"],
    color: "rose",
    badge: "Spicy!"
  },

  // --- COLUMN 3 PRODUCTS ---
  {
    id: "masala-medium-85g",
    name: "Masala Medium",
    size: "85g",
    price: 15,
    category: "Spices & Seasonings",
    description: "A well-balanced, mild masala blend with beautiful sweet spice undertones and gentle warmth. Perfect for family curries and stews.",
    benefits: ["Family-friendly mild heat", "Rich golden color from turmeric", "Versatile base for stews and dry rubs"],
    color: "rose"
  },
  {
    id: "mixed-herbs-20g",
    name: "Mixed Herbs",
    size: "20g",
    price: 13,
    category: "Herbs & Leaves",
    description: "A classic cupboard staple combining dried marjoram, basil, oregano, thyme, and sage. Instant savory garden fresh flavour.",
    benefits: ["Expertly balanced blend of 5 green herbs", "Ultimate versatility for pasta, bakes, and roasts", "Sourced locally"],
    color: "emerald"
  },
  {
    id: "mogodu-masala-mix-60g",
    name: "Mogodu Masala Mix",
    size: "60g",
    price: 25,
    category: "Spices & Seasonings",
    description: "A masterfully crafted seasoning designed specifically for slow-cooked Mogodu (traditional South African tripe). Enhances rich gravy beautifully.",
    benefits: ["Tailored for traditional tripe dishes", "Rich, deep earthy and savoury notes", "Locks in hearty traditional flavors"],
    color: "rose",
    badge: "Traditional",
    featured: true
  },
  {
    id: "paprika-50g",
    name: "Paprika",
    size: "50g",
    price: 15,
    category: "Spices & Seasonings",
    description: "Premium sweet ground red bell peppers. Imparts a gentle, sweet woodsy warmth and an incredibly beautiful deep red dye to foods.",
    benefits: ["Vibrant natural crimson colouring", "Sweet, smoky-sweet aroma", "Rich in vitamin A and carotenoids"],
    color: "rose"
  },
  {
    id: "parsley-20g",
    name: "Parsley Leaves",
    size: "20g",
    price: 13,
    category: "Herbs & Leaves",
    description: "Sun-dried flaked parsley leaves. Delivers a clean, herbaceous, and mildly peppery taste to balance garlic, creams, and seafood.",
    benefits: ["Cleansing and refreshing palate", "Perfect for garlic butter, sauces, and potato garnishes", "Organic leaf quality"],
    color: "emerald"
  },
  {
    id: "potatofriend-seasoning-60g",
    name: "PotatoFriend Seasoning",
    size: "60g",
    price: 25,
    category: "Spices & Seasonings",
    description: "Our signature blend of savory herbs, garlic, and sea salt designed to turn humble potato chips, roasts, or wedges into absolute masterpieces.",
    benefits: ["Absolute fan-favorite for roasted potatoes", "Crispy herbaceous coating", "Delightful garlic-herb accents"],
    color: "rose",
    badge: "Customer Favourite",
    featured: true
  },
  {
    id: "rose-petals-20g",
    name: "Rose Petals",
    size: "20g",
    price: 15,
    category: "Wellness Teas & Flowers",
    description: "Whole culinary-grade pink and red rose petals. Infuses a luxurious, delicate floral note to teas, baking, desserts, or organic bath blends.",
    benefits: ["Gentle, elegant floral flavor", "Excellent for stress relief and skin soothing", "Aesthetic and sensory booster"],
    color: "red"
  },
  {
    id: "rosemary-20g",
    name: "Rosemary Leaves",
    size: "20g",
    price: 15,
    category: "Herbs & Leaves",
    description: "Needle-like dried rosemary leaves, highly aromatic with notes of pine, citrus, and wood. Perfect for roast lamb, chicken, and sourdough.",
    benefits: ["Deep piney and camphoraceous notes", "Enhances memory and cognitive focus", "Aids fat digestion in heavy meals"],
    color: "emerald"
  },
  {
    id: "senna-leaves-coarse-50g",
    name: "Senna Leaves (Coarse)",
    size: "50g",
    price: 15,
    category: "Herbs & Leaves",
    description: "Coarsely crushed dried Senna leaves (Senna alexandrina). Highly regarded in natural herbal wellness for its reliable, fast-acting digestive cleansing.",
    benefits: ["Traditional digestive detox and laxative", "Purifying tea infusion", "Sourced from high-quality wild plants"],
    color: "emerald"
  },
  {
    id: "senna-leaves-whole-50g",
    name: "Senna Leaves (Whole)",
    size: "50g",
    price: 15,
    category: "Herbs & Leaves",
    description: "Whole sun-dried Senna leaves, perfect for slow herbal infusions. Offers natural body cleansing and intestinal comfort.",
    benefits: ["100% whole leaf quality", "Encourages healthy bowel regularity", "Gentle purification brewing"],
    color: "emerald",
    badge: "Wellness"
  },
  {
    id: "senna-leaves-powder-50g",
    name: "Senna Leaves Powder",
    size: "50g",
    price: 15,
    category: "Herbs & Leaves",
    description: "Finely milled Senna leaves powder for instant brewing and accurate portion control. Used for rapid digestive comfort and cleansing.",
    benefits: ["Convenient pre-ground powder", "Instant dissolution in warm water", "Highly potent bowel support"],
    color: "emerald"
  },
  {
    id: "soursop-leaves-15g",
    name: "Soursop Leaves",
    size: "15g",
    price: 13,
    category: "Herbs & Leaves",
    description: "Whole dried Soursop (Graviola) leaves. Traditionally brewed as a cellular-support tea known for boosting immune vitality.",
    benefits: ["Traditional cellular immune booster", "Rich in unique active Acetogenins", "Soothing, mild herbal broth"],
    color: "emerald",
    badge: "Rare Herb"
  },
  {
    id: "soursop-leaves-powder-30g",
    name: "Soursop Leaves Powder",
    size: "30g",
    price: 25,
    category: "Herbs & Leaves",
    description: "Finely powdered soursop leaves. Offers a highly bioavailable dose of Graviola nutrients, perfect for mixing into smoothies or health cups.",
    benefits: ["Concentrated cellular immunity", "Convenient smoothie booster", "Pure and untreated"],
    color: "emerald"
  },
  {
    id: "thyme-20g",
    name: "Thyme Leaves",
    size: "20g",
    price: 13,
    category: "Herbs & Leaves",
    description: "Dried thyme leaves with a sharp, earthy, and warm woodsy herbal note. Exceptional with roasted poultry, mushrooms, and hearty ragus.",
    benefits: ["Supports chest and respiratory health", "Essential for classic bouquet garni", "Sourced from prime South African hills"],
    color: "emerald"
  },
  {
    id: "turmeric-powder-50g",
    name: "Turmeric Powder",
    size: "50g",
    price: 15,
    category: "Spices & Seasonings",
    description: "Premium bright golden turmeric powder containing active curcumin. Earthy, slightly bitter, and woody. The gold standard of wellness spices.",
    benefits: ["High active curcumin content", "Powerful systemic anti-inflammatory", "Gives curries their magnificent golden hue"],
    color: "amber",
    badge: "Superfood",
    featured: true
  }
];

export const RECIPES: Recipe[] = [
  {
    id: "mogodu-stew",
    title: "Traditional Slow-Cooked Mogodu Stew",
    description: "A cherished South African classic. Slow-cooked tripe rendered incredibly tender in a rich gravy spiced with our signature Mogodu Masala Mix.",
    spicesUsed: ["Mogodu Masala Mix", "Black Pepper"],
    prepTime: "20 mins",
    cookTime: "3 hrs",
    servings: 4,
    ingredients: [
      "1kg Cleaned Beef Tripe (Mogodu), cut into bite-sized pieces",
      "1 large onion, finely chopped",
      "2 tablespoons Um'Afrika Mogodu Masala Mix",
      "1 teaspoon Um'Afrika Ground Black Pepper",
      "1 tablespoon coarse Himalayan pink salt",
      "2 medium potatoes, cubed",
      "3 cups water"
    ],
    instructions: [
      "Thoroughly rinse the tripe and place it in a large heavy-bottomed pot.",
      "Cover with water, add the Himalayan Pink Salt, and bring to a boil. Reduce heat and simmer gently for 2 hours until the tripe starts getting tender.",
      "Add the chopped onions, PotatoFriend (optional), and the Mogodu Masala Mix.",
      "Add the cubed potatoes and continue to simmer for an additional 45 minutes until the potatoes are soft and the gravy is thick and rich.",
      "Season with ground black pepper to taste, and serve hot with dombolo (steamed bread) or pap."
    ],
    imageUrl: "https://images.unsplash.com/photo-1547928500-3049cb4722a5?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "perfect-crispy-braai-potatoes",
    title: "Perfect Crispy Braai Potatoes",
    description: "Crispy-edged, golden braai-friendly potato wedges seasoned to perfection with PotatoFriend Seasoning and coarse pink salt.",
    spicesUsed: ["PotatoFriend Seasoning", "Himalayan Pink Salt Coarse"],
    prepTime: "10 mins",
    cookTime: "40 mins",
    servings: 6,
    ingredients: [
      "1kg russet potatoes, washed and cut into wedges",
      "3 tablespoons olive oil or butter",
      "3 tablespoons PotatoFriend Seasoning",
      "1 teaspoon coarse Himalayan pink salt"
    ],
    instructions: [
      "Preheat your oven or prepare your braai grid (indirect heat) to 200°C.",
      "Parboil the potato wedges in salted water for 5-7 minutes. Drain and let them dry completely in a colander.",
      "Toss the dry wedges with olive oil, PotatoFriend Seasoning, and coarse Himalayan pink salt in a bowl.",
      "Spread the potatoes on a baking sheet or a braai basket in a single layer.",
      "Roast for 30-35 minutes, turning once, until they are golden-brown and crunch-perfect on the outside."
    ],
    imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "cleansing-hibiscus-guava-iced-tea",
    title: "Cleansing Hibiscus & Guava Leaf Tea",
    description: "An antioxidant-rich wellness tea that combines the tartness of Hibiscus with the deep wellness benefits of Guava Leaves.",
    spicesUsed: ["Hibiscus Flowers", "Guava Leaves"],
    prepTime: "5 mins",
    cookTime: "10 mins",
    servings: 4,
    ingredients: [
      "2 tablespoons dried Hibiscus Flowers",
      "4-5 dried Guava Leaves",
      "1 liter fresh spring water",
      "1 tablespoon raw honey (optional)",
      "Lemon slices and mint for garnish"
    ],
    instructions: [
      "In a medium pot, bring 1 liter of fresh water to a rolling boil.",
      "Turn off the heat. Add the Guava Leaves and the Hibiscus Flowers directly into the water.",
      "Cover the pot and allow the herbs to steep for 10-15 minutes, allowing the water to turn a deep, beautiful crimson.",
      "Strain the tea into a heat-resistant jug.",
      "Stir in raw honey while warm, if desired. Allow to cool, then refrigerate.",
      "Serve over ice cubes with fresh lemon slices and mint leaves for an ultra-refreshing wellness tonic."
    ],
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "ashwagandha-100g",
    userName: "Naledi M.",
    rating: 5,
    comment: "This Ashwagandha has been a game changer for my sleep and stress levels. High quality and fine grind!",
    date: "2026-06-15"
  },
  {
    id: "r2",
    productId: "mogodu-masala-mix-60g",
    userName: "Sipho K.",
    rating: 5,
    comment: "Wow, this Mogodu spice mix is perfect! Gives exactly that rich, slow-cooked taste that normally takes hours of seasoning work to achieve.",
    date: "2026-06-20"
  },
  {
    id: "r3",
    productId: "potatofriend-seasoning-60g",
    userName: "Sarah J.",
    rating: 5,
    comment: "My kids call this the 'Magic Powder'. It makes ordinary chips taste like a professional bistro dish. Highly recommend!",
    date: "2026-06-25"
  },
  {
    id: "r4",
    productId: "diabetes-spice-mix-50g",
    userName: "Mpho S.",
    rating: 4,
    comment: "Very pleasant tasting spice mix. I drink it as a warm tea in the morning, and it feels very cleansing.",
    date: "2026-06-18"
  },
  {
    id: "r5",
    productId: "guava-leaves-20g",
    userName: "Thabo L.",
    rating: 5,
    comment: "Proper dried guava leaves! Hard to find quality leaves like this. Excellent for soothing stomach issues.",
    date: "2026-06-28"
  }
];
