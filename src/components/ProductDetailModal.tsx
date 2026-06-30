import React, { useState } from "react";
import { X, Star, Heart, CheckCircle2, ShoppingBag, Send } from "lucide-react";
import { Product, Review } from "../types";
import { TraditionalBorder } from "./BrandLogo";

interface ProductDetailModalProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAddToCart: (quantity: number) => void;
  onClose: () => void;
  reviews: Review[];
  onAddReview: (productId: string, rating: number, comment: string, userName: string) => void;
}

export default function ProductDetailModal({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onClose,
  reviews,
  onAddReview,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(5);
  const [userName, setUserName] = useState("");
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  const productReviews = reviews.filter((r) => r.productId === product.id);
  const averageRating =
    productReviews.length > 0
      ? (productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1)
      : "5.0";

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim()) return;

    onAddReview(product.id, rating, comment.trim(), userName.trim());
    setUserName("");
    setComment("");
    setRating(5);
    setSuccessMessage("Thank you! Your review has been added successfully.");
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const getJarColor = (color: string) => {
    switch (color) {
      case "emerald": return "#3E6B52";
      case "red": return "#D0342C";
      case "amber": return "#D58A24";
      case "rose": return "#9E3C27";
      case "stone":
      default: return "#555555";
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background Overlay */}
        <div
          onClick={onClose}
          className="fixed inset-0 bg-gray-900/60 backdrop-blur-xs transition-opacity"
          aria-hidden="true"
        ></div>

        {/* Center alignment trick for older browsers */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        {/* Modal Panel */}
        <div className="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full border border-gray-100 animate-slideUp">
          
          {/* Close Button */}
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            
            {/* Left Column: Visual Showcase */}
            <div className="md:col-span-5 bg-radial from-gray-50 to-gray-100/60 p-8 flex flex-col justify-center items-center relative overflow-hidden border-b md:border-b-0 md:border-r border-gray-100">
              
              {/* Subtle ethnic geometry accents */}
              <TraditionalBorder height={10} className="absolute top-0 inset-x-0" />

              {/* Scalable Premium Jar Illustration */}
              <svg
                className="w-48 h-64 drop-shadow-lg"
                viewBox="0 0 100 130"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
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
                <path
                  d="M26 65 Q50 63, 74 65 L74 110 C74 117, 65 123, 50 123 C35 123, 26 117, 26 110 Z"
                  fill={getJarColor(product.color)}
                  fillOpacity="0.85"
                />
                <path d="M33 16 H67 L65 26 H35 Z" fill="#C08A60" />
                <path d="M45 16 H55 L54 26 H46 Z" fill="#A7724C" />
                <rect x="32" y="70" width="36" height="26" rx="3" fill="#FCF9F2" stroke="#DFD8C4" strokeWidth="1" />
                <text x="50" y="78" textAnchor="middle" fill="#5C5543" fontSize="5" fontWeight="bold" fontFamily="monospace" letterSpacing="0.5">UM'ΛFRIKΛ</text>
                <text x="50" y="85" textAnchor="middle" fill="#2E5A44" fontSize="5.5" fontWeight="bold" fontFamily="serif">{product.name.split(" ")[0]}</text>
                <text x="50" y="92" textAnchor="middle" fill="#B83E26" fontSize="4.5" fontWeight="bold" fontFamily="sans-serif">{product.size}</text>
                <path d="M28 45 L28 105" stroke="white" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
              </svg>

              <div className="mt-6 text-center">
                <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#B83E26] bg-[#B83E26]/5 px-3 py-1 rounded-full border border-[#B83E26]/10">
                  100% Organic & Pure
                </div>
                <p className="text-[11px] text-gray-400 mt-2 font-serif italic">
                  Preserved with high barrier protection bordeaux seals
                </p>
              </div>
            </div>

            {/* Right Column: Detailed Product Controls */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
              
              {/* Product Info */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400 font-mono">
                    {product.category}
                  </span>
                  
                  {/* Stars summary */}
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-[#E5A93B] fill-[#E5A93B]" />
                    <span className="text-xs font-bold text-gray-700">{averageRating}</span>
                    <span className="text-xs text-gray-400">({productReviews.length} reviews)</span>
                  </div>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                  {product.name}
                </h2>

                {/* Sizing & Pricing banner */}
                <div className="flex items-center space-x-4 mt-3 pb-4 border-b border-gray-100">
                  <div className="text-2xl font-mono font-extrabold text-[#2E5A44]">
                    R {product.price.toFixed(2)}
                  </div>
                  <span className="text-xs text-gray-400 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100 font-medium">
                    Package Weight: <strong className="text-gray-700">{product.size}</strong>
                  </span>
                </div>

                {/* Description */}
                <div className="mt-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Product Profile</h4>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Health & Culinary Benefits Bullets */}
                <div className="mt-5 bg-gray-50/70 p-4 rounded-2xl border border-gray-100">
                  <h4 className="text-xs font-bold text-[#2E5A44] uppercase tracking-wider font-mono mb-2">Key Sourcing & Benefits</h4>
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start text-xs text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-[#2E5A44] shrink-0 mr-2 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Purchase Actions */}
              <div className="mt-6 pt-5 border-t border-gray-100">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  
                  {/* Quantity selector */}
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden self-start sm:self-auto">
                    <button
                      id="decrement-qty-btn"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors font-bold"
                    >
                      -
                    </button>
                    <span className="px-5 text-sm font-mono font-bold text-gray-800">
                      {quantity}
                    </span>
                    <button
                      id="increment-qty-btn"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart & Favorites */}
                  <div className="flex items-center gap-3 grow">
                    <button
                      id="add-to-cart-modal-btn"
                      onClick={() => {
                        onAddToCart(quantity);
                        setQuantity(1);
                      }}
                      className="flex-1 bg-[#2E5A44] hover:bg-[#1E3C2C] text-white py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-150 flex items-center justify-center space-x-2 shadow-xs hover:shadow-md"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Cart (R {(product.price * quantity).toFixed(2)})</span>
                    </button>

                    <button
                      id="fav-toggle-modal-btn"
                      onClick={onToggleFavorite}
                      className={`p-3.5 rounded-xl border transition-colors ${
                        isFavorite
                          ? "bg-[#B83E26]/10 border-[#B83E26]/20 text-[#B83E26]"
                          : "bg-white border-gray-200 text-gray-400 hover:text-[#B83E26] hover:bg-gray-50"
                      }`}
                      title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                    >
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                  </div>

                </div>
              </div>

              {/* Reviews Section */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h3 className="font-serif text-lg font-bold text-gray-900 mb-4">
                  Customer Reviews ({productReviews.length})
                </h3>

                {/* Review success alert */}
                {successMessage && (
                  <div className="mb-4 bg-emerald-50 text-emerald-800 border border-emerald-100 p-3 rounded-lg text-xs font-semibold">
                    {successMessage}
                  </div>
                )}

                {/* Reviews List */}
                <div className="space-y-4 max-h-48 overflow-y-auto pr-1">
                  {productReviews.length > 0 ? (
                    productReviews.map((review) => (
                      <div key={review.id} className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-semibold text-xs text-gray-800">{review.userName}</span>
                          <span className="text-[10px] text-gray-400 font-mono">{review.date}</span>
                        </div>
                        <div className="flex items-center space-x-0.5 mb-1.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating ? "text-[#E5A93B] fill-[#E5A93B]" : "text-gray-200"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed italic">
                          "{review.comment}"
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-400 italic">No reviews yet for this product. Be the first to write one!</p>
                  )}
                </div>

                {/* Add Review Form */}
                <form id="add-review-form" onSubmit={handleSubmitReview} className="mt-6 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono mb-3">
                    Write a Review
                  </h4>

                  <div className="space-y-3">
                    {/* Stars selector */}
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">Your Rating:</span>
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => {
                          const starVal = i + 1;
                          return (
                            <button
                              key={i}
                              type="button"
                              id={`star-btn-${starVal}`}
                              onClick={() => setRating(starVal)}
                              onMouseEnter={() => setHoverRating(starVal)}
                              onMouseLeave={() => setHoverRating(null)}
                              className="p-0.5 text-[#E5A93B]"
                            >
                              <Star
                                className={`w-5 h-5 transition-transform hover:scale-110 ${
                                  starVal <= (hoverRating ?? rating) ? "fill-[#E5A93B]" : "text-gray-300 fill-transparent"
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Username and Comments */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-4">
                        <input
                          id="review-username-input"
                          type="text"
                          required
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#2E5A44]"
                        />
                      </div>
                      <div className="sm:col-span-8 flex gap-2">
                        <input
                          id="review-comment-input"
                          type="text"
                          required
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          placeholder="Share your experience..."
                          className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#2E5A44]"
                        />
                        <button
                          type="submit"
                          id="submit-review-btn"
                          className="bg-[#2E5A44] hover:bg-[#1E3C2C] text-white p-2 rounded-lg transition-colors flex items-center justify-center shrink-0"
                          title="Submit Review"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
