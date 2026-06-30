import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Are your spices and seasoning mixes free from chemical preservatives?",
      answer: "Yes, absolutely! Unlike mass-produced spices, all Um'Afrika seasonings, herbs, and superfood powders are 100% organic, pure, and salt-free. We never add monosodium glutamate (MSG), silica anti-caking agents, synthetic food coloring, or cheap starch fillers. You get 100% active, pure herb and spice."
    },
    {
      question: "How do I brew the traditional Guava and Soursop Leaves?",
      answer: "For dried whole leaves (like Guava Leaves or Soursop Leaves): Add 4 to 5 leaves to 1 liter of water. Bring to a rolling boil, then turn off the stove and let it steep covered for 10-15 minutes until the color turns to a beautiful deep red or amber. Strain and drink warm, or refrigerate to enjoy as an iced wellness tonic. For the powder format, simply stir 1/2 teaspoon into a cup of hot water."
    },
    {
      question: "What is your shipping policy and rates across South Africa?",
      answer: "We offer Nationwide Courier Delivery directly to your doorstep (including Gauteng, Western Cape, KZN, Eastern Cape, and rural hubs). Delivery is flat-rated at R10, but becomes 100% FREE for all orders over R250. Orders are dispatched from Johannesburg within 24 hours, and delivery takes 2 to 4 business days."
    },
    {
      question: "What is Mogodu Masala Mix and how is it used?",
      answer: "Our signature Mogodu Masala Mix is a customized heritage blend of spices (paprika, coriander, cumin, zesty onions, and gentle garlic herbs) balanced specifically to cut the rich fattiness of traditional tripe (Mogodu) and create a beautifully thick, fragrant, and highly savory red stew. It replaces the need for 5 or 6 separate spices."
    },
    {
      question: "What is the difference between Senna Leaves (Coarse), Whole, and Powder?",
      answer: "They are all made from pure Senna alexandrina, but suit different preferences. Whole leaves are ideal for traditional slow-boiled infusions. Coarse leaves are crushed for rapid steeping in teapots. Senna Powder dissolves instantly in warm water for quick preparation and high bioavailability."
    },
    {
      question: "Can I pay securely online?",
      answer: "Yes. Our payment infrastructure supports credit/debit cards (Visa and Mastercard), secure Instant EFT (for immediate clearing via standard South African banking portals), and direct ordering with automated pre-filled details via WhatsApp."
    }
  ];

  return (
    <section className="py-12 bg-white rounded-3xl border border-gray-100 shadow-xs p-6 sm:p-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#B83E26] bg-[#B83E26]/5 px-3 py-1 rounded-full border border-[#B83E26]/10">
            Answers & Assistance
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-gray-900 mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Everything you need to know about our organic farming partners, traditional preparations, and nationwide shipping.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-gray-100 rounded-2xl overflow-hidden transition-all duration-200 bg-gray-50"
              >
                <button
                  type="button"
                  id={`faq-toggle-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left p-5 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-serif text-xs sm:text-sm font-bold text-gray-800 leading-snug">
                    {faq.question}
                  </span>
                  <span className="ml-4 text-[#2E5A44] shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>
                
                {isOpen && (
                  <div className="p-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-50 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
