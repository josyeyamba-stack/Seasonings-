import React, { useState } from "react";
import { X, ShoppingBag, Trash2, ShieldCheck, CreditCard, Landmark, MessageCircle, CheckCircle2, RefreshCw } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "form" | "processing" | "success">("cart");
  
  // Checkout Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "eft" | "whatsapp">("card");
  
  // Card Detail fields (simulated)
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  
  const [orderId, setOrderId] = useState("");
  const [loadingStep, setLoadingStep] = useState("");

  if (!isOpen) return null;

  // Calculators
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingThreshold = 250;
  const shippingCost = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 10;
  const vatIncluded = subtotal * 0.15; // 15% South African VAT included
  const grandTotal = subtotal + shippingCost;

  const handleStartCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutStep("form");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === "whatsapp") {
      setCheckoutStep("processing");
      setLoadingStep("Preparing your WhatsApp order message...");
      
      setTimeout(() => {
        const itemsList = cart.map(item => `- ${item.quantity}x ${item.product.name} (${item.product.size}) - R ${(item.product.price * item.quantity).toFixed(2)}`).join("\n");
        const msg = `Hello Um'Afrika Seasonings! I would like to place an order:

*Customer Details:*
- Name: ${fullName}
- Email: ${email}
- Phone: ${phone}
- Address: ${address}, ${city}, ${postalCode}

*Items Ordered:*
${itemsList}

*Subtotal:* R ${subtotal.toFixed(2)}
*Delivery Cost:* R ${shippingCost.toFixed(2)}
*Grand Total:* R ${grandTotal.toFixed(2)}

Please confirm my order and send payment/banking details. Thank you!`;

        const whatsappUrl = `https://wa.me/27768953408?text=${encodeURIComponent(msg)}`;
        
        // Open the WhatsApp chat
        window.open(whatsappUrl, "_blank");
        
        const randomNum = Math.floor(100000 + Math.random() * 900000);
        setOrderId(`UA-WA-${randomNum}`);
        setCheckoutStep("success");
      }, 1000);
      return;
    }

    setCheckoutStep("processing");
    
    // Simulate payment gateway loading
    const messages = [
      "Connecting to secure payment gateway...",
      "Verifying credentials & processing...",
      "Securing organic stock elements...",
      "Finalizing invoice details..."
    ];
    
    let step = 0;
    setLoadingStep(messages[0]);
    
    const interval = setInterval(() => {
      step++;
      if (step < messages.length) {
        setLoadingStep(messages[step]);
      } else {
        clearInterval(interval);
        // Generate pseudo order number
        const randomNum = Math.floor(100000 + Math.random() * 900000);
        setOrderId(`UA-${randomNum}`);
        setCheckoutStep("success");
      }
    }, 1200);
  };

  const handleReset = () => {
    onClearCart();
    setCheckoutStep("cart");
    setFullName("");
    setEmail("");
    setPhone("");
    setAddress("");
    setCity("");
    setPostalCode("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop overlay */}
        <div
          onClick={onClose}
          className="absolute inset-0 bg-gray-900/60 backdrop-blur-xs transition-opacity cursor-pointer"
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-md transform transition-all duration-300 animate-slideLeft">
            
            <div className="flex h-full flex-col bg-white shadow-2xl border-l border-gray-100">
              
              {/* Drawer Header */}
              <div className="px-5 py-6 bg-[#1F4054] text-white flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#E5A93B]" />
                  <h2 className="font-serif text-lg font-bold">
                    {checkoutStep === "cart" && "Your Shopping Bag"}
                    {checkoutStep === "form" && "Secure Checkout"}
                    {checkoutStep === "processing" && "Processing"}
                    {checkoutStep === "success" && "Order Success!"}
                  </h2>
                </div>
                <button
                  id="close-cart-btn"
                  onClick={onClose}
                  className="rounded-full p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Step 1: Cart Items Listing */}
              {checkoutStep === "cart" && (
                <>
                  <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {cart.length === 0 ? (
                      <div className="h-full flex flex-col justify-center items-center text-center p-6">
                        <div className="w-16 h-16 rounded-full bg-[#2E5A44]/10 flex items-center justify-center text-[#2E5A44] mb-4">
                          <ShoppingBag className="w-8 h-8" />
                        </div>
                        <h3 className="font-serif text-lg font-bold text-gray-900">Your bag is empty</h3>
                        <p className="text-xs text-gray-500 mt-2 max-w-xs">
                          Looks like you haven't added any premium spices or wellness teas to your bag yet.
                        </p>
                        <button
                          id="cart-continue-shopping"
                          onClick={onClose}
                          className="mt-6 bg-[#2E5A44] hover:bg-[#1E3C2C] text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-xs"
                        >
                          Explore Spices
                        </button>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div
                          key={item.product.id}
                          className="flex items-center space-x-4 bg-gray-50 p-3.5 rounded-2xl border border-gray-100"
                        >
                          {/* Miniature visual container with CSS color representation */}
                          <div className="w-14 h-14 bg-white rounded-xl border border-gray-100 flex items-center justify-center shrink-0 relative">
                            <span
                              className={`w-4 h-6 rounded-xs opacity-80`}
                              style={{
                                backgroundColor:
                                  item.product.color === "emerald"
                                    ? "#3E6B52"
                                    : item.product.color === "red"
                                    ? "#D0342C"
                                    : item.product.color === "amber"
                                    ? "#D58A24"
                                    : item.product.color === "rose"
                                    ? "#9E3C27"
                                    : "#555555",
                              }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-[7px] font-mono font-bold text-gray-400">JAR</span>
                            </div>
                          </div>

                          {/* Item Info */}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif text-xs sm:text-sm font-bold text-gray-900 truncate">
                              {item.product.name}
                            </h4>
                            <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                              Size: {item.product.size} | R {item.product.price.toFixed(2)}
                            </p>

                            {/* Quantity buttons */}
                            <div className="flex items-center space-x-2 mt-2">
                              <button
                                id={`dec-cart-qty-${item.product.id}`}
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="w-6 h-6 rounded-md bg-white border border-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center font-bold text-xs select-none"
                              >
                                -
                              </button>
                              <span className="text-xs font-mono font-bold text-gray-800">
                                {item.quantity}
                              </span>
                              <button
                                id={`inc-cart-qty-${item.product.id}`}
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="w-6 h-6 rounded-md bg-white border border-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center font-bold text-xs select-none"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          {/* Delete Item button */}
                          <button
                            id={`remove-cart-item-${item.product.id}`}
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-2 text-gray-400 hover:text-[#B83E26] hover:bg-[#B83E26]/5 rounded-xl transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="border-t border-gray-100 bg-gray-50 p-5 space-y-4">
                      {/* Subtotal calculation breakdown */}
                      <div className="space-y-2 text-xs text-gray-600 font-mono">
                        <div className="flex justify-between">
                          <span>Bag Subtotal</span>
                          <span>R {subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="flex items-center">
                            Delivery Shipping
                            {subtotal < shippingThreshold && (
                              <span className="ml-1.5 text-[9px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-sm">
                                Free at R250
                              </span>
                            )}
                          </span>
                          <span>{shippingCost === 0 ? "FREE" : `R ${shippingCost.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-gray-400 text-[10px]">
                          <span>15% VAT Included</span>
                          <span>(R {vatIncluded.toFixed(2)})</span>
                        </div>
                        <div className="border-t border-gray-200 pt-3 flex justify-between text-sm font-bold text-gray-900">
                          <span className="font-serif">Grand Total</span>
                          <span>R {grandTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        id="checkout-proceed-btn"
                        onClick={handleStartCheckout}
                        className="w-full bg-[#2E5A44] hover:bg-[#1E3C2C] text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-xs hover:shadow-md flex items-center justify-center space-x-2"
                      >
                        <span>Proceed to Checkout</span>
                      </button>
                      <div className="flex items-center justify-center space-x-1 text-[10px] text-gray-400 font-mono">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Secure checkout backed by 256-bit SSL protection</span>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Step 2: Shipping & Payment Form */}
              {checkoutStep === "form" && (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="flex-1 flex flex-col justify-between overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    <h3 className="font-serif text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 mb-3">
                      1. Delivery Information
                    </h3>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono mb-1">
                          Full Name
                        </label>
                        <input
                          id="checkout-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Sipho Khumalo"
                          className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:bg-white focus:border-[#2E5A44]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono mb-1">
                            Email Address
                          </label>
                          <input
                            id="checkout-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="sipho@example.co.za"
                            className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:bg-white focus:border-[#2E5A44]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono mb-1">
                            Mobile Number
                          </label>
                          <input
                            id="checkout-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="076 123 4567"
                            className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:bg-white focus:border-[#2E5A44]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono mb-1">
                          Street Address
                        </label>
                        <input
                          id="checkout-address"
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="12 Tyrwhitt Ave, Rosebank"
                          className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:bg-white focus:border-[#2E5A44]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono mb-1">
                            City / Suburb
                          </label>
                          <input
                            id="checkout-city"
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Johannesburg"
                            className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:bg-white focus:border-[#2E5A44]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 font-mono mb-1">
                            Postal Code
                          </label>
                          <input
                            id="checkout-postal"
                            type="text"
                            required
                            value={postalCode}
                            onChange={(e) => setPostalCode(e.target.value)}
                            placeholder="2196"
                            className="w-full text-xs px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-hidden focus:bg-white focus:border-[#2E5A44]"
                          />
                        </div>
                      </div>
                    </div>

                    <h3 className="font-serif text-sm font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 mt-6 mb-3 flex items-center gap-2">
                      2. Payment Method
                    </h3>

                    {/* Payment selectors */}
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        id="pay-card-btn"
                        onClick={() => setPaymentMethod("card")}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                          paymentMethod === "card"
                            ? "border-[#2E5A44] bg-[#2E5A44]/5 text-[#2E5A44]"
                            : "border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        <CreditCard className="w-5 h-5 mb-1.5" />
                        <span className="text-[10px] font-bold font-mono">Card</span>
                      </button>

                      <button
                        type="button"
                        id="pay-eft-btn"
                        onClick={() => setPaymentMethod("eft")}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                          paymentMethod === "eft"
                            ? "border-[#2E5A44] bg-[#2E5A44]/5 text-[#2E5A44]"
                            : "border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        <Landmark className="w-5 h-5 mb-1.5" />
                        <span className="text-[10px] font-bold font-mono">Secure EFT</span>
                      </button>

                      <button
                        type="button"
                        id="pay-whatsapp-btn"
                        onClick={() => setPaymentMethod("whatsapp")}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${
                          paymentMethod === "whatsapp"
                            ? "border-[#2E5A44] bg-[#2E5A44]/5 text-[#2E5A44]"
                            : "border-gray-200 text-gray-500 hover:bg-gray-50"
                        }`}
                      >
                        <MessageCircle className="w-5 h-5 mb-1.5" />
                        <span className="text-[10px] font-bold font-mono">WhatsApp</span>
                      </button>
                    </div>

                    {/* Card fields if selected */}
                    {paymentMethod === "card" && (
                      <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-3 mt-4 animate-fadeIn">
                        <div>
                          <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono mb-1">
                            Card Number
                          </label>
                          <input
                            id="card-number-input"
                            type="text"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="4000 1234 5678 9010"
                            className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#2E5A44]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono mb-1">
                              Expiry Date
                            </label>
                            <input
                              id="card-expiry-input"
                              type="text"
                              required
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="MM/YY"
                              className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#2E5A44]"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono mb-1">
                              CVV Code
                            </label>
                            <input
                              id="card-cvv-input"
                              type="password"
                              maxLength={3}
                              required
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              placeholder="123"
                              className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#2E5A44]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === "eft" && (
                      <div className="p-4 bg-[#1F4054]/5 rounded-2xl border border-[#1F4054]/10 text-xs text-gray-600 mt-4 animate-fadeIn leading-relaxed">
                        🏦 <strong>Instant EFT</strong> allows you to log in to your South African bank directly (FNB, Standard Bank, Capitec, Nedbank, Absa) for real-time clearance. Your order is dispatched instantly upon transaction authorization.
                      </div>
                    )}

                    {paymentMethod === "whatsapp" && (
                      <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-xs text-[#2E5A44] mt-4 animate-fadeIn leading-relaxed">
                        💬 <strong>WhatsApp Order</strong>: You will be redirected to WhatsApp with your order details pre-filled. You can send the message directly to us to finalize your purchase and arrange payment/delivery!
                      </div>
                    )}
                  </div>

                  {/* Summary Bar & Submission Button */}
                  <div className="border-t border-gray-100 bg-gray-50 p-5 space-y-3">
                    <div className="flex justify-between items-center text-xs font-mono text-gray-600">
                      <span>Grand Total Due:</span>
                      <strong className="text-sm text-gray-900 font-extrabold">R {grandTotal.toFixed(2)}</strong>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        id="checkout-back-btn"
                        onClick={() => setCheckoutStep("cart")}
                        className="px-4 py-3 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl text-xs font-bold transition-all"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        id="checkout-submit-btn"
                        className="flex-1 bg-[#B83E26] hover:bg-[#9B301D] text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-xs hover:shadow-md flex items-center justify-center space-x-1.5"
                      >
                        {paymentMethod === "whatsapp" ? (
                          <>
                            <MessageCircle className="w-4 h-4" />
                            <span>Order via WhatsApp</span>
                          </>
                        ) : (
                          <span>Securely Pay R {grandTotal.toFixed(2)}</span>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Step 3: Gateway Processing Loader */}
              {checkoutStep === "processing" && (
                <div className="flex-1 flex flex-col justify-center items-center text-center p-8 space-y-6">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-gray-100 border-t-[#2E5A44] animate-spin"></div>
                    <RefreshCw className="w-6 h-6 text-[#2E5A44] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-gray-900">Processing Your Order</h3>
                    <p className="text-xs text-gray-500 mt-2 font-mono transition-all duration-300">
                      {loadingStep}
                    </p>
                  </div>
                </div>
              )}

              {/* Step 4: Success / Confirmation Screen */}
              {checkoutStep === "success" && (
                <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between">
                  <div className="text-center py-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#2E5A44] flex items-center justify-center mx-auto mb-4 border border-emerald-100 shadow-sm">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="font-serif text-xl font-extrabold text-gray-900">Order Confirmed!</h3>
                    <p className="text-xs text-[#2E5A44] font-semibold mt-1 font-mono uppercase tracking-wider">
                      Order Reference: {orderId}
                    </p>

                    <div className="mt-6 bg-gray-50 p-4 rounded-2xl border border-gray-100 text-left space-y-3">
                      <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
                        Shipping details
                      </h4>
                      <div className="text-xs text-gray-600 font-mono space-y-1">
                        <p><strong>Deliver To:</strong> {fullName}</p>
                        <p><strong>Phone:</strong> {phone}</p>
                        <p><strong>Address:</strong> {address}, {city}, {postalCode}</p>
                        <p><strong>Method:</strong> {paymentMethod === "card" ? "Credit/Debit Card" : paymentMethod === "eft" ? "Instant EFT" : "WhatsApp Order"}</p>
                      </div>

                      <div className="border-t border-gray-200 pt-3 text-[10px] text-gray-500 leading-relaxed font-sans">
                        {paymentMethod === "whatsapp" ? (
                          <div className="space-y-3">
                            <p className="text-emerald-800 font-semibold">
                              💬 Your order details were compiled! If you didn't see the WhatsApp page open, tap the button below to send your order:
                            </p>
                            <a
                              href={`https://wa.me/27768953408?text=${encodeURIComponent(
                                `Hello Um'Afrika Seasonings! I would like to place an order:\n\n*Customer Details:*\n- Name: ${fullName}\n- Email: ${email}\n- Phone: ${phone}\n- Address: ${address}, ${city}, ${postalCode}\n\n*Items Ordered:*\n${cart.map(item => `- ${item.quantity}x ${item.product.name} (${item.product.size}) - R ${(item.product.price * item.quantity).toFixed(2)}`).join("\n")}\n\n*Subtotal:* R ${subtotal.toFixed(2)}\n*Delivery Cost:* R ${shippingCost.toFixed(2)}\n*Grand Total:* R ${grandTotal.toFixed(2)}\n\nPlease confirm my order and send payment/banking details. Thank you!`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all w-full text-center"
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>Send Order on WhatsApp</span>
                            </a>
                          </div>
                        ) : (
                          <p>
                            📦 We have dispatched an email confirmation to <strong>{email}</strong>. Our courier partner will deliver your organic spices within <strong>2 to 4 business days</strong>. A tracking number will follow.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    id="order-success-continue-shopping"
                    onClick={handleReset}
                    className="w-full bg-[#2E5A44] hover:bg-[#1E3C2C] text-white py-4 rounded-xl font-bold text-sm transition-all shadow-xs"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}

            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
