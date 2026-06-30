import React from "react";
import { Plus, Heart, ShoppingBag, Eye, ShieldCheck } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string;
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAddToCart: () => void;
  onClick: () => void;
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onClick,
}: ProductCardProps) {
  // Map color names to Tailwind colors for backgrounds and borders
  const getColorClasses = (color: string) => {
    switch (color) {
      case "emerald":
        return {
          bg: "bg-[#2E5A44]/10",
          text: "text-[#2E5A44]",
          border: "border-[#2E5A44]/20",
          powder: "#3E6B52",
          accent: "#2E5A44",
        };
      case "red":
        return {
          bg: "bg-[#B83E26]/10",
          text: "text-[#B83E26]",
          border: "border-[#B83E26]/20",
          powder: "#D0342C",
          accent: "#B83E26",
        };
      case "amber":
        return {
          bg: "bg-[#E5A93B]/10",
          text: "text-[#D48C15]",
          border: "border-[#E5A93B]/20",
          powder: "#D58A24",
          accent: "#E5A93B",
        };
      case "rose":
        return {
          bg: "bg-[#B2533E]/10",
          text: "text-[#B2533E]",
          border: "border-[#B2533E]/20",
          powder: "#9E3C27",
          accent: "#B2533E",
        };
      case "stone":
      default:
        return {
          bg: "bg-gray-100",
          text: "text-gray-700",
          border: "border-gray-200",
          powder: "#555555",
          accent: "#4B5563",
        };
    }
  };

  const style = getColorClasses(product.color);

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-white rounded-2xl border border-gray-100 hover:border-gray-200 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
    >
      {/* Absolute Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.badge && (
          <span className="px-2.5 py-1 text-[9px] font-mono font-bold tracking-wider uppercase rounded-full bg-[#111111] text-white shadow-xs">
            {product.badge}
          </span>
        )}
        {product.price > 25 && (
          <span className="px-2.5 py-1 text-[9px] font-mono font-bold tracking-wider uppercase rounded-full bg-[#E5A93B] text-gray-900 shadow-xs">
            Premium
          </span>
        )}
      </div>

      {/* Favorites Toggle Button */}
      <button
        id={`fav-btn-${product.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite();
        }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full shadow-xs hover:scale-110 transition-transform ${
          isFavorite
            ? "bg-[#B83E26]/10 text-[#B83E26]"
            : "bg-white/80 hover:bg-white text-gray-400 hover:text-[#B83E26]"
        }`}
        title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
      >
        <Heart className="w-4 h-4 fill-current" />
      </button>

      {/* Visual Product Banner & Jar SVG */}
      <div
        onClick={onClick}
        className="w-full pt-8 pb-6 flex items-center justify-center bg-radial from-gray-50/50 to-gray-100/50 cursor-pointer relative overflow-hidden group-hover:from-white group-hover:to-gray-50 transition-colors"
      >
        {/* Subtle decorative grid/ tribal accent on hover */}
        <div className="absolute inset-0 bg-[radial-gradient(#2e5a44_1px,transparent_1px)] [background-size:16px_16px] opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300"></div>

        {/* Scalable Premium Jar Illustration */}
        <svg
          className="w-32 h-44 drop-shadow-md group-hover:scale-105 transition-transform duration-300"
          viewBox="0 0 100 130"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Glass Jar Body Outline */}
          <path
            d="M25 40 C25 28, 75 28, 75 40 L75 110 C75 118, 65 125, 50 125 C35 125, 25 118, 25 110 Z"
            fill="white"
            fillOpacity="0.4"
            stroke="#D1D5DB"
            strokeWidth="1.5"
          />
          <path
            d="M32 25 H68 V32 C68 35, 32 35, 32 32 Z"
            fill="white"
            fillOpacity="0.5"
            stroke="#D1D5DB"
            strokeWidth="1.5"
          />

          {/* Spice Powder/Herb Level inside */}
          <path
            d="M26 65 Q50 63, 74 65 L74 110 C74 117, 65 123, 50 123 C35 123, 26 117, 26 110 Z"
            fill={style.powder}
            fillOpacity="0.85"
          />

          {/* Textured Cork Lid */}
          <path
            d="M33 16 H67 L65 26 H35 Z"
            fill="#C08A60"
          />
          {/* Cork shading */}
          <path
            d="M45 16 H55 L54 26 H46 Z"
            fill="#A7724C"
          />
          <circle cx="38" cy="20" r="1" fill="#8C5835" />
          <circle cx="52" cy="22" r="1.2" fill="#8C5835" />
          <circle cx="61" cy="18" r="0.8" fill="#8C5835" />

          {/* Organic Label */}
          <rect
            x="32"
            y="70"
            width="36"
            height="26"
            rx="3"
            fill="#FCF9F2"
            stroke="#DFD8C4"
            strokeWidth="1"
          />
          {/* Label lines */}
          <text
            x="50"
            y="78"
            textAnchor="middle"
            fill="#5C5543"
            fontSize="5"
            fontWeight="bold"
            fontFamily="monospace"
            letterSpacing="0.5"
          >
            UM'ΛFRIKΛ
          </text>
          <text
            x="50"
            y="85"
            textAnchor="middle"
            fill="#2E5A44"
            fontSize="5.5"
            fontWeight="bold"
            fontFamily="serif"
          >
            {product.name.split(" ")[0]}
          </text>
          <text
            x="50"
            y="92"
            textAnchor="middle"
            fill="#B83E26"
            fontSize="4.5"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            {product.size}
          </text>

          {/* Soft glass glare */}
          <path
            d="M28 45 L28 105"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.4"
          />
          <path
            d="M72 45 L72 80"
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
            strokeOpacity="0.2"
          />
        </svg>

        {/* Quick View Overlay Button */}
        <button
          id={`quick-view-${product.id}`}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/95 hover:bg-white text-gray-800 text-xs font-semibold px-4 py-2 rounded-full shadow-md border border-gray-100 flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Info & Purchase Area */}
      <div className="p-4 sm:p-5 flex flex-col grow justify-between bg-white border-t border-gray-50">
        <div onClick={onClick} className="cursor-pointer">
          <div className="flex justify-between items-start mb-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              {product.category}
            </span>
            <span className="text-xs font-mono font-medium text-gray-500 bg-gray-50 px-2 py-0.5 rounded-sm">
              {product.size}
            </span>
          </div>

          <h3 className="font-serif text-[15px] sm:text-base font-bold text-gray-900 group-hover:text-[#2E5A44] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing and Add to Cart Button */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100/70">
          <div>
            <span className="text-[11px] text-gray-400 font-medium font-mono">Price</span>
            <div className="text-base sm:text-lg font-mono font-extrabold text-gray-900 leading-none">
              R {product.price.toFixed(2)}
            </div>
          </div>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
            className="flex items-center justify-center bg-[#2E5A44] hover:bg-[#1E3C2C] text-white p-2.5 sm:px-4 sm:py-2.5 rounded-xl font-semibold text-xs transition-colors duration-150 shadow-xs hover:shadow-md select-none gap-1.5"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
