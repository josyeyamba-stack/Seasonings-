import React, { useState, useEffect } from "react";
import { 
  Heart, 
  Filter, 
  Trash2, 
  ArrowUpDown, 
  Sparkles, 
  RotateCcw, 
  Phone, 
  Mail, 
  ShoppingBag,
  Leaf, 
  SlidersHorizontal,
  ChevronRight,
  BookOpen,
  Info,
  CheckCircle,
  Clock
} from "lucide-react";

import { Product, CartItem, Review } from "./types";
import { PRODUCTS, CATEGORIES, REVIEWS, IMAGE_PATHS } from "./data/storeData";

// Components
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductDetailModal from "./components/ProductDetailModal";
import CartDrawer from "./components/CartDrawer";
import RecipesSection from "./components/RecipesSection";
import AboutUsSection from "./components/AboutUsSection";
import FAQSection from "./components/FAQSection";
import BrandLogo, { TraditionalBorder } from "./components/BrandLogo";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("shop");
  
  // State variables synchronized with LocalStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("umafrika_cart");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("umafrika_favorites");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("umafrika_reviews");
    return saved ? JSON.parse(saved) : REVIEWS;
  });

  // UI state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");
  const [selectedWeight, setSelectedWeight] = useState<string>("all");
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: "", show: false });

  // Sync to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem("umafrika_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("umafrika_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("umafrika_reviews", JSON.stringify(reviews));
  }, [reviews]);

  // Toast Helper
  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => {
      setToast({ message: "", show: false });
    }, 2800);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const nextCart = [...prev];
        nextCart[existingIdx].quantity += quantity;
        return nextCart;
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${quantity}x ${product.name} to your cart!`);
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    const removedItem = cart.find((item) => item.product.id === productId);
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    if (removedItem) {
      showToast(`Removed ${removedItem.product.name} from your cart.`);
    }
  };

  const handleClearCart = () => {
    setCart([]);
    showToast("Shopping cart cleared.");
  };

  // Favorites Handlers
  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const product = PRODUCTS.find((p) => p.id === productId);
      if (exists) {
        showToast(`Removed ${product?.name || "item"} from favorites.`);
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Added ${product?.name || "item"} to your favorites!`);
        return [...prev, productId];
      }
    });
  };

  // Review Handler
  const handleAddReview = (productId: string, rating: number, comment: string, userName: string) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName,
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  // Recipe Link Trigger: allows recipes to deep-link to product filters
  const handleShopSpicesFromRecipe = (spices: string[]) => {
    // Navigate to shop view
    setCurrentView("shop");
    // Clear other filters
    setOnlyFavorites(false);
    setSelectedCategory("all");
    setSelectedWeight("all");
    // Set search query to match the spice names (by picking the first or listing)
    if (spices.length > 0) {
      // Find the first matching product in our catalog to isolate it, or filter by search query
      const match = spices[0];
      setSearchQuery(match.split(" ")[0]); // E.g. "Mogodu" or "PotatoFriend"
      showToast(`Showing spices for recipe: ${spices.join(", ")}`);
    }
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  // Newsletter Submit
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setNewsletterEmail("");
    setTimeout(() => setNewsletterSuccess(false), 5000);
  };

  // Product Filter Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // Search query filter
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter
    const matchesCategory =
      selectedCategory === "all" ||
      product.category.toLowerCase().replace(" & ", "-").replace(" ", "-") === selectedCategory;

    // Weight/Size filter
    let matchesWeight = true;
    if (selectedWeight !== "all") {
      const weightInt = parseInt(product.size.replace(/[^0-9]/g, ""), 10);
      const isBulk = product.size.toLowerCase().includes("1kg");
      
      if (selectedWeight === "under-50") {
        matchesWeight = !isBulk && weightInt < 50;
      } else if (selectedWeight === "50-100") {
        matchesWeight = !isBulk && weightInt >= 50 && weightInt <= 100;
      } else if (selectedWeight === "bulk") {
        matchesWeight = isBulk;
      }
    }

    // Favorites only filter
    const matchesFavorites = !onlyFavorites || favorites.includes(product.id);

    return matchesSearch && matchesCategory && matchesWeight && matchesFavorites;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") {
      return a.price - b.price;
    }
    if (sortBy === "price-desc") {
      return b.price - a.price;
    }
    if (sortBy === "alphabetical") {
      return a.name.localeCompare(b.name);
    }
    return 0; // "default" order (as listed in array)
  });

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedWeight("all");
    setOnlyFavorites(false);
    setSortBy("default");
    showToast("Product filters reset successfully.");
  };

  // Helper to count items per category
  const getCategoryCount = (slug: string) => {
    return PRODUCTS.filter((p) => {
      const pSlug = p.category.toLowerCase().replace(" & ", "-").replace(" ", "-");
      return slug === "all" || pSlug === slug;
    }).length;
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-gray-800 flex flex-col font-sans select-none antialiased">
      
      {/* Navbar Integration */}
      <Navbar
        cart={cart}
        favoritesCount={favorites.length}
        onCartClick={() => setIsCartOpen(true)}
        onFavoritesClick={() => {
          setOnlyFavorites(!onlyFavorites);
          setCurrentView("shop");
        }}
        onNavigate={(view) => {
          setCurrentView(view);
          if (view !== "shop") {
            setOnlyFavorites(false);
          }
        }}
        currentView={currentView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Hero Banner Section (Only displayed on primary Shop landing view) */}
      {currentView === "shop" && !searchQuery && selectedCategory === "all" && !onlyFavorites && (
        <section className="relative w-full overflow-hidden bg-gray-900 text-white">
          {/* Main Visual Image Layer */}
          <div className="absolute inset-0 z-0">
            <img
              src={IMAGE_PATHS.heroBanner}
              alt="Um'Afrika Spices Banner"
              className="w-full h-full object-cover opacity-35 scale-102"
              referrerPolicy="no-referrer"
            />
            {/* Dark vignette gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent"></div>
          </div>

          {/* Interactive banner caption content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 md:py-32 flex flex-col justify-center items-start">
            <div className="max-w-xl space-y-5">
              <div className="inline-flex items-center space-x-2 bg-[#E5A93B]/10 border border-[#E5A93B]/20 px-3.5 py-1.5 rounded-full text-[#E5A93B]">
                <Sparkles className="w-4 h-4" />
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase">
                  100% Pure Raw African Seasonings
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-white">
                Flavor Crafted <br />
                <span className="text-[#E5A93B]">By Nature & Soil</span>
              </h1>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-md">
                Locally sourced herbs, therapeutic superfood powders, and hand-ground ancestral spice blends designed to elevate your dishes and nourish your body. Zero chemicals. Zero MSG. Just absolute pure heritage.
              </p>

              {/* Quick links to core culinary blends */}
              <div className="pt-4 flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest mr-2">Quick Shop:</span>
                <button
                  id="hero-quick-mogodu"
                  onClick={() => {
                    setSearchQuery("Mogodu");
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className="bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white border border-white/10 transition-colors"
                >
                  Mogodu Masala
                </button>
                <button
                  id="hero-quick-braai"
                  onClick={() => {
                    setSearchQuery("Braai");
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className="bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white border border-white/10 transition-colors"
                >
                  Braai Spice
                </button>
                <button
                  id="hero-quick-leaves"
                  onClick={() => {
                    setSelectedCategory("herbs-leaves");
                    window.scrollTo({ top: 400, behavior: "smooth" });
                  }}
                  className="bg-white/10 hover:bg-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white border border-white/10 transition-colors"
                >
                  Organic Leaves
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Traditional Color Accent Ribbon */}
          <TraditionalBorder height={14} className="absolute bottom-0 inset-x-0" />
        </section>
      )}

      {/* Main Workspace Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Dynamic Navigation Workspace Switcher */}
        {currentView === "shop" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Filter Sidebar (Desktop Left Sidebar / Fully Mobile Responsive Drawer style) */}
            <aside className="lg:col-span-3 space-y-6">
              
              {/* Reset All Filters button (visible when filtering) */}
              {(selectedCategory !== "all" || selectedWeight !== "all" || searchQuery || onlyFavorites) && (
                <button
                  id="clear-filters-btn"
                  onClick={handleResetFilters}
                  className="w-full bg-[#B83E26]/5 hover:bg-[#B83E26]/10 text-[#B83E26] border border-[#B83E26]/15 py-3 rounded-2xl text-xs font-bold font-mono transition-all flex items-center justify-center space-x-2 shadow-2xs"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>CLEAR FILTER CRITERIA</span>
                </button>
              )}

              {/* Favourites Only Filter Toggle */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Heart className={`w-4 h-4 ${onlyFavorites ? "text-[#B83E26] fill-current" : "text-gray-400"}`} />
                    <span className="text-xs font-bold text-gray-800">Favorites Vault</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-sm">
                    {favorites.length}
                  </span>
                </div>
                <button
                  id="toggle-favorites-sidebar-btn"
                  onClick={() => setOnlyFavorites(!onlyFavorites)}
                  className={`w-full text-xs py-2 px-3 rounded-lg border font-semibold transition-all ${
                    onlyFavorites
                      ? "bg-[#B83E26] text-white border-transparent shadow-xs"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {onlyFavorites ? "Showing Favorites Only" : "Show Favorites Only"}
                </button>
              </div>

              {/* Categories Navigation with dynamic product count badges */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-4">
                <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-2 flex items-center space-x-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-[#2E5A44]" />
                  <span>Shop Categories</span>
                </h3>

                <div className="flex flex-col space-y-1.5">
                  {/* All Category Option */}
                  <button
                    id="cat-pill-all"
                    onClick={() => setSelectedCategory("all")}
                    className={`flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors ${
                      selectedCategory === "all"
                        ? "bg-[#2E5A44]/10 text-[#2E5A44] font-bold"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <span className="truncate">All Spices & Herbs</span>
                    <span className="text-[10px] font-mono font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-sm">
                      {getCategoryCount("all")}
                    </span>
                  </button>

                  {/* Individual Categories from price list */}
                  {CATEGORIES.map((cat) => {
                    const isSelected = selectedCategory === cat.slug;
                    return (
                      <button
                        key={cat.slug}
                        id={`cat-pill-${cat.slug}`}
                        onClick={() => setSelectedCategory(cat.slug)}
                        className={`flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors ${
                          isSelected
                            ? "bg-[#2E5A44]/10 text-[#2E5A44] font-bold"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }`}
                        title={cat.description}
                      >
                        <span className="truncate">{cat.name}</span>
                        <span className="text-[10px] font-mono font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-sm">
                          {getCategoryCount(cat.slug)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Package Size/Weight Filters */}
              <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-4">
                <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 pb-2">
                  Packaging Options
                </h3>

                <div className="grid grid-cols-1 gap-1.5 text-xs">
                  {[
                    { label: "All Package Sizes", value: "all" },
                    { label: "Light Herbal Sachets (15g - 40g)", value: "under-50" },
                    { label: "Medium Spice Blends (50g - 100g)", value: "50-100" },
                    { label: "Bulk Catering Packs (1kg)", value: "bulk" },
                  ].map((weight) => (
                    <button
                      key={weight.value}
                      id={`weight-pill-${weight.value}`}
                      onClick={() => setSelectedWeight(weight.value)}
                      className={`text-left p-2.5 rounded-xl transition-colors ${
                        selectedWeight === weight.value
                          ? "bg-[#2E5A44]/10 text-[#2E5A44] font-bold border-l-4 border-[#2E5A44]"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                    >
                      {weight.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sourcing Promise Stamp */}
              <div className="bg-[#2E5A44]/5 p-5 rounded-2xl border border-[#2E5A44]/10 text-center space-y-2">
                <Leaf className="w-8 h-8 text-[#2E5A44] mx-auto animate-pulse" />
                <h4 className="font-serif text-xs font-extrabold text-[#2E5A44] uppercase tracking-wider">
                  The Um'Afrika Pledge
                </h4>
                <p className="text-[10px] text-gray-500 leading-relaxed">
                  We guarantee 100% natural, additive-free botanical purity. Sourced responsibly from cooperative smallholdings across the African continent.
                </p>
              </div>

            </aside>

            {/* Core Product Grid Display (Right Area) */}
            <div className="lg:col-span-9 space-y-6">
              
              {/* Product Filtering and Sorting Bar */}
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 font-mono text-xs">
                
                {/* Search / Filter result indicators */}
                <div className="text-gray-500">
                  {searchQuery || selectedCategory !== "all" || selectedWeight !== "all" || onlyFavorites ? (
                    <div>
                      Found <strong className="text-gray-900">{sortedProducts.length}</strong> matching spices
                    </div>
                  ) : (
                    <div>
                      Browsing Full Range (<strong className="text-gray-900">{PRODUCTS.length}</strong>)
                    </div>
                  )}
                </div>

                {/* Sorting and Actions */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center space-x-2">
                    <ArrowUpDown className="w-4 h-4 text-gray-400 shrink-0" />
                    <span className="text-gray-400">Sort:</span>
                  </div>

                  <select
                    id="sort-products-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-gray-50 border border-gray-200 text-gray-700 px-3 py-2 rounded-xl focus:outline-hidden focus:border-[#2E5A44]"
                  >
                    <option value="default">Default Order</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="alphabetical">Alphabetical: A-Z</option>
                  </select>
                </div>

              </div>

              {/* Active Filters Display Chips */}
              {(selectedCategory !== "all" || selectedWeight !== "all" || searchQuery || onlyFavorites) && (
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400">Active Filters:</span>
                  
                  {selectedCategory !== "all" && (
                    <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full border border-gray-200 flex items-center">
                      Category: {CATEGORIES.find((c) => c.slug === selectedCategory)?.name}
                      <button onClick={() => setSelectedCategory("all")} className="ml-1.5 text-gray-400 hover:text-gray-600 font-bold">×</button>
                    </span>
                  )}

                  {selectedWeight !== "all" && (
                    <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full border border-gray-200 flex items-center">
                      Size: {selectedWeight === "under-50" ? "< 50g" : selectedWeight === "50-100" ? "50g - 100g" : "1kg Bulk"}
                      <button onClick={() => setSelectedWeight("all")} className="ml-1.5 text-gray-400 hover:text-gray-600 font-bold">×</button>
                    </span>
                  )}

                  {searchQuery && (
                    <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full border border-gray-200 flex items-center">
                      Search: "{searchQuery}"
                      <button onClick={() => setSearchQuery("")} className="ml-1.5 text-gray-400 hover:text-gray-600 font-bold">×</button>
                    </span>
                  )}

                  {onlyFavorites && (
                    <span className="text-xs bg-gray-100 text-[#B83E26] px-3 py-1.5 rounded-full border border-[#B83E26]/20 flex items-center">
                      ♥ Favorites Vault
                      <button onClick={() => setOnlyFavorites(false)} className="ml-1.5 text-gray-400 hover:text-gray-600 font-bold">×</button>
                    </span>
                  )}
                </div>
              )}

              {/* Primary Product Grid Loop */}
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
                  {sortedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isFavorite={favorites.includes(product.id)}
                      onToggleFavorite={() => handleToggleFavorite(product.id)}
                      onAddToCart={() => handleAddToCart(product, 1)}
                      onClick={() => setSelectedProduct(product)}
                    />
                  ))}
                </div>
              ) : (
                /* Empty state when filters do not match any item */
                <div className="text-center py-20 bg-white border border-gray-100 rounded-3xl p-8 shadow-xs max-w-md mx-auto">
                  <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                    <Filter className="w-6 h-6 animate-pulse" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-gray-900">No matching spices</h3>
                  <p className="text-xs text-gray-500 mt-2">
                    We couldn't find any spices matching your current combination of categories, search terms, or package sizes.
                  </p>
                  <button
                    id="no-match-reset-btn"
                    onClick={handleResetFilters}
                    className="mt-6 bg-[#2E5A44] hover:bg-[#1E3C2C] text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-xs"
                  >
                    View Entire Catalog
                  </button>
                </div>
              )}

            </div>

          </div>
        )}

        {/* Recipes Sub-Workspace Switching */}
        {currentView === "recipes" && (
          <RecipesSection onShopSpices={handleShopSpicesFromRecipe} />
        )}

        {/* Our Story Heritage Sub-Workspace Switching */}
        {currentView === "about" && (
          <AboutUsSection />
        )}

        {/* FAQs Assistance Sub-Workspace Switching */}
        {currentView === "faq" && (
          <FAQSection />
        )}

      </main>

      {/* Structured Footer */}
      <footer className="bg-[#0B0B0B] text-white border-t border-gray-900 mt-20 relative overflow-hidden">
        
        {/* Authentic traditional beadwork ribbon */}
        <TraditionalBorder height={14} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Column 1: Brand & Bio */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex flex-col items-start select-none">
                <BrandLogo size="md" showPattern={false} className="!items-start" />
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed max-w-sm pt-2">
                Authentic, premium South African brand sourcing raw, stone-ground medicinal spices, organic leaves, and culinary blends designed for full body wellness and ancestral flavors. 
              </p>
              <div className="text-xs text-gray-400 font-mono space-y-1">
                <p className="flex items-center"><Phone className="w-3.5 h-3.5 mr-2 text-gray-500" /> 076 895 3408</p>
                <p className="flex items-center"><Mail className="w-3.5 h-3.5 mr-2 text-gray-500" /> info@umafrika.africa</p>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-serif text-xs font-bold text-[#E5A93B] uppercase tracking-wider">Quick Exploration</h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li>
                  <button onClick={() => { setCurrentView("shop"); handleResetFilters(); }} className="hover:text-white transition-colors">
                    Shop Online Store
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView("recipes")} className="hover:text-white transition-colors">
                    Culinary & Herbal Recipes
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView("about")} className="hover:text-white transition-colors">
                    Our Heritage Story
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView("faq")} className="hover:text-white transition-colors">
                    Frequently Asked Questions
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Botanical Guidelines */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="font-serif text-xs font-bold text-[#E5A93B] uppercase tracking-wider">Categories</h4>
              <ul className="text-xs text-gray-400 space-y-2">
                <li>
                  <button onClick={() => { setCurrentView("shop"); setSelectedCategory("spices-seasonings"); }} className="hover:text-white transition-colors">
                    Culinary Blends
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentView("shop"); setSelectedCategory("herbs-leaves"); }} className="hover:text-white transition-colors">
                    Organic Leaves
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentView("shop"); setSelectedCategory("seeds-superfoods"); }} className="hover:text-white transition-colors">
                    Medicinal Seeds
                  </button>
                </li>
                <li>
                  <button onClick={() => { setCurrentView("shop"); setSelectedCategory("wellness-teas"); }} className="hover:text-white transition-colors">
                    Wellness Teas
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-serif text-xs font-bold text-[#E5A93B] uppercase tracking-wider">The Sourcing Letter</h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Subscribe to receive traditional recipes, new wild-harvest arrivals, and organic health tips.
              </p>
              
              {newsletterSuccess ? (
                <div className="p-3 bg-[#2E5A44]/20 text-[#2E5A44] border border-[#2E5A44]/30 rounded-xl text-xs font-semibold text-center animate-fadeIn">
                  ✓ Successfully subscribed!
                </div>
              ) : (
                <form id="newsletter-form" onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="flex-1 text-xs px-3.5 py-2.5 bg-gray-900 border border-gray-800 rounded-xl focus:outline-hidden focus:border-[#2E5A44] text-white placeholder-gray-600"
                  />
                  <button
                    type="submit"
                    id="newsletter-submit-btn"
                    className="bg-[#2E5A44] hover:bg-[#1E3C2C] text-white px-4 rounded-xl text-xs font-bold transition-all"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

          </div>

          <div className="border-t border-gray-800 mt-12 pt-6 text-center text-[10px] text-gray-500 font-mono space-y-2">
            <p>© 2026 Um'Afrika Seasonings (Pty) Ltd. Sourced organically from African soils.</p>
            <p className="text-gray-600">Disclaimer: Traditional remedy descriptions do not substitute professional medical assistance.</p>
          </div>
        </div>
      </footer>

      {/* Slide-out Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Product Detailed Modal Overlay */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          isFavorite={favorites.includes(selectedProduct.id)}
          onToggleFavorite={() => handleToggleFavorite(selectedProduct.id)}
          onAddToCart={(quantity) => {
            handleAddToCart(selectedProduct, quantity);
            setSelectedProduct(null);
          }}
          onClose={() => setSelectedProduct(null)}
          reviews={reviews}
          onAddReview={handleAddReview}
        />
      )}

      {/* Gentle Floating Notification Toast */}
      {toast.show && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white py-3.5 px-6 rounded-2xl shadow-xl border border-gray-800 flex items-center space-x-2.5 animate-slideLeft font-mono text-xs max-w-sm">
          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
          <span className="truncate">{toast.message}</span>
        </div>
      )}

    </div>
  );
}
