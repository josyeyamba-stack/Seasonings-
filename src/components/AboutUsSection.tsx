import React from "react";
import { Leaf, Phone, Mail, Award, CheckSquare, ShieldCheck, Heart } from "lucide-react";
import { IMAGE_PATHS } from "../data/storeData";
import BrandLogo from "./BrandLogo";

export default function AboutUsSection() {
  return (
    <section className="py-12 bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Title & Brand Logo Header */}
        <div className="text-center flex flex-col items-center">
          <div className="mb-6">
            <BrandLogo size="lg" showPattern={true} />
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#2E5A44] bg-[#2E5A44]/5 px-3 py-1 rounded-full border border-[#2E5A44]/10">
            Our Heritage & Story
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">
            Sourced by Tradition, Prepared for Life
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2 max-w-2xl mx-auto">
            Bringing the rich soil, traditional wisdom, and therapeutic power of African botanicals directly to your kitchen.
          </p>
        </div>

        {/* Story Block with Image */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Sourcing Image Container */}
          <div className="md:col-span-5 h-72 rounded-2xl overflow-hidden relative shadow-md">
            <img
              src={IMAGE_PATHS.bowls}
              alt="Raw African Spices in Rustic Bowls"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 bg-[#1F4054]/90 p-4 text-center">
              <span className="text-[10px] font-mono tracking-widest text-[#E5A93B] font-bold uppercase">
                Est. 2024 • Sourced Organic
              </span>
            </div>
          </div>

          {/* Sourcing Philosophy */}
          <div className="md:col-span-7 space-y-4">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F4054]">
              The Um'Afrika Philosophy
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              At <strong>Um'Afrika Seasonings</strong>, we believe that seasoning is more than just flavor—it is a vital pillar of health, family gatherings, and ancestral heritage. 
            </p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              From our famous <strong>Mogodu Masala Mix</strong> (crafted specifically to unlock the rich gravies of slow-cooked tripe) to therapeutic remedies like <strong>Ashwagandha</strong>, <strong>Guava Leaves</strong>, and the blessed <strong>Kilonji Black Seeds</strong>, every item is ground from 100% pure, sun-dried harvests. We completely reject artificial colors, anti-caking chemical compounds, and fillers.
            </p>
            
            {/* Sourcing Guarantees badges */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center space-x-2 text-xs text-gray-700">
                <CheckSquare className="w-4.5 h-4.5 text-[#2E5A44] shrink-0" />
                <span>100% Salt & MSG Free Blends</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-700">
                <Leaf className="w-4.5 h-4.5 text-[#2E5A44] shrink-0" />
                <span>Fair-Trade Local Sourcing</span>
              </div>
            </div>
          </div>

        </div>

        {/* Value Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
            <Award className="w-8 h-8 text-[#E5A93B] mx-auto mb-3" />
            <h4 className="font-serif text-sm font-bold text-gray-800">Premium Grade Purity</h4>
            <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
              Sifted, sorted, and double-washed to ensure pristine seeds, vibrant leaves, and dust-free wellness powders.
            </p>
          </div>

          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
            <ShieldCheck className="w-8 h-8 text-[#2E5A44] mx-auto mb-3" />
            <h4 className="font-serif text-sm font-bold text-gray-800">Double Bordeaux Seals</h4>
            <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
              Packaged in high-barrier UV protection glass jars to preserve the delicate aroma and volatile medicinal oils of herbs.
            </p>
          </div>

          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 text-center">
            <Heart className="w-8 h-8 text-[#B83E26] mx-auto mb-3" />
            <h4 className="font-serif text-sm font-bold text-gray-800">Ancestral Herbal Wisdom</h4>
            <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
              Traditional recipes and remedies used for generations in cellular support, glucose support, and vitality.
            </p>
          </div>
        </div>

        {/* Contact info coordinates */}
        <div className="p-6 bg-[#1F4054] rounded-3xl text-white flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
          <div className="text-center md:text-left space-y-1">
            <h4 className="font-serif text-lg font-bold text-[#E5A93B]">Have Sourcing Inquiries or Bulk Requests?</h4>
            <p className="text-xs text-white/80">Get in touch directly with our Johannesburg-based customer assistance team.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto font-mono text-xs">
            <a
              href="tel:0768953408"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-3 rounded-xl transition-colors text-center"
            >
              <Phone className="w-4 h-4 text-[#E5A93B]" />
              <span>076 895 3408</span>
            </a>
            
            <a
              href="mailto:info@umafrika.africa"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 px-4 py-3 rounded-xl transition-colors text-center"
            >
              <Mail className="w-4 h-4 text-[#E5A93B]" />
              <span>info@umafrika.africa</span>
            </a>
          </div>
        </div>

        {/* Social Badges and Handles */}
        <div className="text-center text-xs text-gray-400 pt-2 border-t border-gray-100">
          <div className="flex flex-wrap justify-center gap-6">
            <span className="font-mono">Facebook: <strong>UM'Afrika_Seasonings</strong></span>
            <span className="font-mono">Instagram: <strong>@umafrika_seasonings</strong></span>
            <span className="font-mono">TikTok: <strong>@umafrika_seasonings</strong></span>
          </div>
        </div>
      </div>
    </section>
  );
}
