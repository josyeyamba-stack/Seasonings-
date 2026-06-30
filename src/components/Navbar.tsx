import React, { useState } from "react";
import { ShoppingBag, Search, Menu, X, Heart, Leaf, ShieldCheck, HelpCircle } from "lucide-react";
import { CartItem } from "../types";
import BrandLogo, { TraditionalBorder } from "./BrandLogo";

interface NavbarProps {
  cart: CartItem[];
  favoritesCount: number;
  onCartClick: () => void;
  onFavoritesClick: () => void;
  onNavigate: (view: string) => void;
  currentView: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Navbar({
  cart,
  favoritesCount,
  onCartClick,
  onFavoritesClick,
  onNavigate,
  currentView,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Shop Spices", view: "shop" },
    { name: "Our Recipes", view: "recipes" },
    { name: "Our Story", view: "about" },
    { name: "FAQ", view: "faq" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-xs border-b border-gray-100">
      {/* Authentic Traditional Beadwork Ribbon at the very top */}
      <TraditionalBorder height={14} />

      {/* Top Notification Bar - Organic & Traditional Motif */}
      <div className="w-full bg-[#111111] text-white py-2 px-4 text-center text-[11px] font-mono tracking-wider relative overflow-hidden">
        <span className="inline-block">
          🇿🇦 <span className="font-bold text-[#E5A93B]">FREE DELIVERIES</span> FOR ORDERS OVER R250 • NATIONWIDE COURIER R10
        </span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left Side: Mobile Menu Button & Brand Logo */}
        <div className="flex items-center">
          <button
            id="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-900 focus:outline-hidden mr-2"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Elegant traditional Logo recreated from branding picture */}
          <div 
            onClick={() => { onNavigate("shop"); setIsMobileMenuOpen(false); }}
            className="cursor-pointer transition-transform hover:scale-102 flex items-center select-none"
          >
            <BrandLogo size="md" showPattern={true} />
          </div>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-8 lg:space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.view}
              id={`nav-link-${link.view}`}
              onClick={() => onNavigate(link.view)}
              className={`text-sm font-semibold tracking-wide transition-colors duration-150 relative py-2 ${
                currentView === link.view
                  ? "text-[#2E5A44] font-bold"
                  : "text-gray-600 hover:text-[#2E5A44]"
              }`}
            >
              {link.name}
              {currentView === link.view && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#2E5A44] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Side: Search, Favorites, and Cart */}
        <div className="flex items-center space-x-4">
          {/* Dynamic Search Box */}
          <div className="relative">
            {isSearchExpanded ? (
              <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 w-48 sm:w-64 transition-all duration-300">
                <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
                <input
                  id="search-input-field"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search spices, herbs..."
                  className="w-full text-xs bg-transparent focus:outline-hidden text-gray-800"
                  autoFocus
                />
                <button 
                  id="close-search-btn"
                  onClick={() => { setIsSearchExpanded(false); onSearchChange(""); }}
                  className="text-gray-400 hover:text-gray-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                id="expand-search-btn"
                onClick={() => { setIsSearchExpanded(true); onNavigate("shop"); }}
                className="p-2 rounded-full hover:bg-gray-50 text-gray-600 hover:text-gray-900 transition-colors"
                title="Search Products"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Favorites Button */}
          <button
            id="fav-navbar-btn"
            onClick={onFavoritesClick}
            className="p-2 rounded-full hover:bg-gray-50 text-gray-600 hover:text-[#B83E26] transition-colors relative"
            title="My Favorites"
          >
            <Heart className="w-5 h-5" />
            {favoritesCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#B83E26] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Cart Button with Total Count */}
          <button
            id="cart-navbar-btn"
            onClick={onCartClick}
            className="p-2.5 rounded-full bg-[#2E5A44] hover:bg-[#224433] text-white transition-colors relative flex items-center space-x-1.5 shadow-sm hover:shadow-md"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            <span className="hidden sm:inline text-xs font-semibold">
              Cart
            </span>
            <span className="w-5 h-5 bg-[#E5A93B] text-gray-900 text-[10px] font-bold rounded-full flex items-center justify-center">
              {cartItemsCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white py-4 px-4 shadow-inner space-y-3 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.view}
              id={`mobile-nav-${link.view}`}
              onClick={() => {
                onNavigate(link.view);
                setIsMobileMenuOpen(false);
              }}
              className={`block w-full text-left py-2.5 px-4 rounded-lg font-medium text-sm transition-colors ${
                currentView === link.view
                  ? "bg-gray-50 text-[#2E5A44] font-bold border-l-4 border-[#2E5A44]"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-2 border-t border-gray-100 flex items-center justify-between px-4 text-xs text-gray-500 font-mono">
            <span>Customer Care: 076 895 3408</span>
            <span>info@umafrika.africa</span>
          </div>
        </div>
      )}
    </header>
  );
}
