import React, { useState } from "react";
import { Clock, Users, Flame, Utensils, ArrowRight, CornerDownRight } from "lucide-react";
import { Recipe } from "../types";
import { RECIPES } from "../data/storeData";

interface RecipesSectionProps {
  onShopSpices: (spices: string[]) => void;
}

export default function RecipesSection({ onShopSpices }: RecipesSectionProps) {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <section className="py-12 bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-10">
      <div className="max-w-4xl mx-auto">
        {/* Title Block */}
        <div className="text-center mb-10">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#B83E26] bg-[#B83E26]/5 px-3 py-1 rounded-full border border-[#B83E26]/10">
            Culinary & Wellness Guides
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">
            Cooking with Um'Afrika
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-2xl mx-auto">
            Discover traditional stews, perfect braai side dishes, and cleansing organic herbal brews curated to showcase the full therapeutic and culinary flavor profile of our range.
          </p>
        </div>

        {selectedRecipe ? (
          /* Detailed Single Recipe View */
          <div className="space-y-8 animate-fadeIn">
            {/* Back to list */}
            <button
              id="back-to-recipes-list"
              onClick={() => setSelectedRecipe(null)}
              className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider text-gray-500 hover:text-gray-900 transition-colors"
            >
              ← Back to recipes list
            </button>

            {/* Split layout: Visual Banner & Summary */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Cover Image */}
              <div className="md:col-span-5 h-64 md:h-80 rounded-2xl overflow-hidden relative shadow-md">
                <img
                  src={selectedRecipe.imageUrl}
                  alt={selectedRecipe.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[10px] font-mono font-bold tracking-widest bg-[#2E5A44] text-white px-2.5 py-1 rounded-full shadow-xs">
                    Featured Culinary Guide
                  </span>
                </div>
              </div>

              {/* Summary, Times, and Quick Shop Trigger */}
              <div className="md:col-span-7 space-y-5">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                  {selectedRecipe.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  "{selectedRecipe.description}"
                </p>

                {/* Badges bar */}
                <div className="flex flex-wrap gap-4 py-3 border-y border-gray-100 text-xs text-gray-500 font-mono">
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-4 h-4 text-[#2E5A44]" />
                    <span>Prep: <strong>{selectedRecipe.prepTime}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Utensils className="w-4 h-4 text-[#2E5A44]" />
                    <span>Cook: <strong>{selectedRecipe.cookTime}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Users className="w-4 h-4 text-[#2E5A44]" />
                    <span>Servings: <strong>{selectedRecipe.servings}</strong></span>
                  </div>
                </div>

                {/* Key Spices Used Alert Banner */}
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">Spices Required</h4>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {selectedRecipe.spicesUsed.map((spice) => (
                        <span key={spice} className="text-xs font-semibold text-gray-800 bg-white border border-gray-200 px-2.5 py-0.5 rounded-md shadow-2xs">
                          {spice}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    id={`shop-spices-recipe-${selectedRecipe.id}`}
                    onClick={() => onShopSpices(selectedRecipe.spicesUsed)}
                    className="shrink-0 bg-[#2E5A44] hover:bg-[#1E3C2C] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center space-x-1"
                  >
                    <span>Shop Ingredients</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Split layout: Ingredients & Instructions */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
              
              {/* Ingredients */}
              <div className="md:col-span-5 space-y-3">
                <h4 className="font-serif text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 flex items-center space-x-2">
                  <Flame className="w-4.5 h-4.5 text-[#B83E26]" />
                  <span>Required Ingredients</span>
                </h4>
                <ul className="space-y-2.5">
                  {selectedRecipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start text-xs text-gray-600 font-mono">
                      <CornerDownRight className="w-4 h-4 text-[#E5A93B] shrink-0 mr-2 mt-0.5" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preparation Instructions */}
              <div className="md:col-span-7 space-y-3">
                <h4 className="font-serif text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
                  Step-by-Step Directions
                </h4>
                <ol className="space-y-4">
                  {selectedRecipe.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="w-6 h-6 rounded-full bg-[#1F4054] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mr-3 mt-0.5 shadow-sm">
                        {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

            </div>
          </div>
        ) : (
          /* Grid of Available Recipes */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECIPES.map((recipe) => (
              <div
                key={recipe.id}
                id={`recipe-card-${recipe.id}`}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Visual Cover */}
                <div className="h-44 overflow-hidden relative bg-gray-50">
                  <img
                    src={recipe.imageUrl}
                    alt={recipe.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest bg-white/90 text-gray-800 border border-gray-100 px-2 py-0.5 rounded-sm">
                      {recipe.cookTime} Cooking
                    </span>
                  </div>
                </div>

                {/* Info and action */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-base font-bold text-gray-900 group-hover:text-[#2E5A44] transition-colors leading-snug line-clamp-1">
                      {recipe.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">
                      {recipe.description}
                    </p>

                    <div className="flex items-center space-x-1 mt-4 text-[10px] text-[#2E5A44] font-mono font-semibold uppercase tracking-wider">
                      <span>Uses:</span>
                      <span className="text-gray-500 lowercase">
                        {recipe.spicesUsed.join(", ")}
                      </span>
                    </div>
                  </div>

                  <button
                    id={`view-recipe-btn-${recipe.id}`}
                    onClick={() => setSelectedRecipe(recipe)}
                    className="w-full mt-5 bg-gray-50 hover:bg-[#2E5A44]/10 text-gray-700 hover:text-[#2E5A44] py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5"
                  >
                    <span>View Recipe Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
