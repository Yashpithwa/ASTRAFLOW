"use client";

import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Check, CreditCard, Loader2, X } from "lucide-react";

/**
 * Demo payment page (no real payments)
 * - Keep black / gray theme consistent with ASTRAFLOW
 * - Client-side validation including Luhn check for card number
 * - Fake processing -> success flow
 */

const PLANS = [
  { id: "free", name: "Free", price: 0, desc: "14-day trial" },
  { id: "pro", name: "Pro", price: 499, desc: "Most popular" },
  { id: "premium", name: "Premium", price: 999, desc: "Best for teams" },
];

function formatCardNumber(value = "") {
  // Remove all non-digits then group in 4s
  return value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value = "") {
  const cleaned = value.replace(/\D/g, "");
  if (cleaned.length === 0) return "";
  if (cleaned.length <= 2) return cleaned;
  return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
}

// Luhn algorithm for basic card validation
function luhnCheck(cc = "") {
  const digits = cc.replace(/\D/g, "");
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    shouldDouble = !shouldDouble;
  }
  return digits.length >= 12 && sum % 10 === 0;
}

export default function Pay() {
  const [planId, setPlanId] = useState("pro");

  const plan = useMemo(() => PLANS.find((p) => p.id === planId) || PLANS[1], [planId]);

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [agree, setAgree] = useState(false);

  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const maskedNumber = (num) => {
    const digits = num.replace(/\D/g, "");
    if (!digits) return "•••• •••• •••• ••••";
    const last4 = digits.slice(-4);
    const blocks = Math.max(4, Math.ceil(digits.length / 4));
    // Show last 4, mask others
    return `•••• •••• •••• ${last4}`.slice(-19);
  };

  const validate = () => {
    const e = {};
    if (!cardName.trim()) e.cardName = "Cardholder name is required";
    const digits = cardNumber.replace(/\D/g, "");
    if (!digits) e.cardNumber = "Card number is required";
    else if (!luhnCheck(cardNumber)) e.cardNumber = "Invalid card number";
    const exp = expiry.replace(/\D/g, "");
    if (!exp || exp.length < 4) e.expiry = "Expiry required (MM/YY)";
    else {
      const mm = parseInt(exp.slice(0, 2), 10);
      const yy = parseInt(exp.slice(2, 4), 10);
      if (!(mm >= 1 && mm <= 12)) e.expiry = "Invalid month";
      else {
        // Basic expiry check (current year)
        const now = new Date();
        const fullYear = 2000 + yy;
        const expDate = new Date(fullYear, mm - 1, 1);
        if (expDate < new Date(now.getFullYear(), now.getMonth(), 1)) e.expiry = "Card expired";
      }
    }
    if (!cvc || cvc.replace(/\D/g, "").length < 3) e.cvc = "Invalid CVC";
    if (!agree) e.agree = "You must accept demo terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Fake processing
    setProcessing(true);
    setErrors({});
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      // In a real app you'd record payment, update user, etc.
    }, 1500);
  };

  const resetForm = () => {
    setCardName("");
    setCardNumber("");
    setExpiry("");
    setCvc("");
    setAgree(false);
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-white">
              Checkout (Demo)
            </h1>
            <p className="text-gray-400 mt-1">This is a demo payment page — no real charges will be made.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3 py-2 rounded-full bg-gray-800 border border-gray-700 flex items-center gap-2">
              <CoinsIcon className="w-5 h-5 text-yellow-400" />
              <div className="text-sm text-gray-300 font-medium">Points: <span className="text-yellow-400 ml-2">1000</span></div>
            </div>
            <Link to="/home" className="text-sm text-gray-400 hover:text-white">Back to dashboard</Link>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: form */}
          <form onSubmit={handlePay} className="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-lg">
            <div className="mb-4">
              <label className="text-sm text-gray-300 font-medium">Choose Plan</label>
              <div className="flex gap-3 mt-3">
                {PLANS.map((p) => (
                  <button
                    type="button"
                    key={p.id}
                    onClick={() => setPlanId(p.id)}
                    className={`px-4 py-2 rounded-xl border ${
                      planId === p.id ? "border-yellow-500 bg-gradient-to-r from-gray-800 to-gray-700" : "border-gray-700 bg-gray-800/60"
                    } text-white font-semibold transition-all`}
                  >
                    <div className="text-sm">{p.name}</div>
                    <div className="text-xs text-gray-400">{p.price === 0 ? "Free" : `₹${p.price}/mo`}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm text-gray-300 font-medium">Cardholder Name</label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="Full name as on card"
                className="w-full mt-2 px-4 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
              />
              {errors.cardName && <div className="text-red-400 text-sm mt-1">{errors.cardName}</div>}
            </div>

            <div className="mb-4">
              <label className="text-sm text-gray-300 font-medium">Card Number</label>
              <div className="flex gap-3 mt-2">
                <input
                  type="text"
                  value={formatCardNumber(cardNumber)}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  maxLength={23}
                  className="flex-1 px-4 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
                />
                <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center border border-gray-700">
                  <CreditCard className="w-5 h-5 text-gray-300" />
                </div>
              </div>
              {errors.cardNumber && <div className="text-red-400 text-sm mt-1">{errors.cardNumber}</div>}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-sm text-gray-300 font-medium">Expiry (MM/YY)</label>
                <input
                  type="text"
                  value={formatExpiry(expiry)}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
                />
                {errors.expiry && <div className="text-red-400 text-sm mt-1">{errors.expiry}</div>}
              </div>

              <div>
                <label className="text-sm text-gray-300 font-medium">CVC</label>
                <input
                  type="text"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="123"
                  maxLength={4}
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
                />
                {errors.cvc && <div className="text-red-400 text-sm mt-1">{errors.cvc}</div>}
              </div>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <input
                id="agree"
                type="checkbox"
                checked={agree}
                onChange={() => setAgree((s) => !s)}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 focus:ring-2 focus:ring-gray-600"
              />
              <label htmlFor="agree" className="text-sm text-gray-300">
                I understand this is a <span className="text-yellow-400 font-semibold">demo</span> and no real charge will be made.
              </label>
            </div>
            {errors.agree && <div className="text-red-400 text-sm mb-2">{errors.agree}</div>}

            <div className="mt-6 flex items-center justify-between gap-4">
              <div>
                <div className="text-sm text-gray-400">Total</div>
                <div className="text-2xl font-bold"> {plan.price === 0 ? "Free" : `₹${plan.price}.00`}</div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => { resetForm(); setSuccess(false); }}
                  className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-gray-300 hover:text-white transition"
                >
                  Reset
                </button>

                <button
                  type="submit"
                  disabled={processing}
                  className={`px-5 py-3 rounded-xl font-bold transition ${
                    processing ? "bg-gray-600 cursor-not-allowed" : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:scale-105"
                  }`}
                >
                  {processing ? (
                    <span className="flex items-center gap-2"><Loader2 className="animate-spin w-4 h-4" /> Processing...</span>
                  ) : (
                    <span>Pay Demo</span>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-4 text-xs text-gray-500">
              Demo card numbers (use only for testing): <br />
              <strong className="text-gray-300">4242 4242 4242 4242</strong> (Visa), expiry any valid future date, any 3-digit CVC.
            </div>
          </form>

          {/* Right: preview / info */}
          <aside className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 border border-gray-700 shadow-lg">
            <div className="mb-6">
              <div className="text-sm text-gray-400">Selected plan</div>
              <div className="mt-2 text-lg font-semibold">{plan.name}</div>
              <div className="text-gray-400">{plan.desc}</div>
            </div>

            <div className="bg-gradient-to-br from-gray-800/60 to-black p-4 rounded-2xl border border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs text-gray-400">Card preview</div>
                <div className="text-xs text-gray-400">Demo</div>
              </div>
              <div className="rounded-xl p-4 bg-gradient-to-br from-gray-700 to-gray-900 text-white">
                <div className="text-sm text-gray-300 mb-2">{cardName || "CARDHOLDER NAME"}</div>
                <div className="text-lg font-mono tracking-widest mb-2">{cardNumber ? maskedNumber(cardNumber) : "•••• •••• •••• ••••"}</div>
                <div className="flex justify-between text-sm text-gray-300">
                  <div>{expiry || "MM/YY"}</div>
                  <div className="text-right">{plan.price === 0 ? "Free" : `₹${plan.price}`}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-sm text-gray-400">
              This is a **demo** payment page. No real transaction will occur. Do not enter real card details unless you know what you're doing.
            </div>

            <div className="mt-6">
              <div className="text-xs text-gray-400">Support</div>
              <div className="text-sm text-gray-300">support@astraflow.example</div>
            </div>
          </aside>
        </div>

        {/* Success modal */}
        {success && (
          <div className="fixed inset-0 z-60 flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div className="relative bg-gray-900 w-full max-w-md rounded-3xl p-6 border border-gray-700 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-green-700 flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-lg font-semibold">Payment successful (demo)</div>
                    <div className="text-sm text-gray-400">Receipt ID: DEMO-{Math.random().toString(36).slice(2, 9).toUpperCase()}</div>
                  </div>
                </div>
                <button onClick={() => setSuccess(false)} className="p-2 rounded-full bg-gray-800 border border-gray-700">
                  <X className="w-4 h-4 text-gray-300" />
                </button>
              </div>

              <div className="text-gray-300 mb-4">
                Thank you — this was a demo charge. Your plan will show as active in the demo environment.
              </div>

              <div className="flex justify-end gap-3">
                <Link to="/home" className="px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-gray-300 hover:text-white">Go Home</Link>
                <button onClick={() => { setSuccess(false); resetForm(); }} className="px-4 py-2 rounded-xl bg-yellow-500 text-black font-semibold">Done</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* small helper icon wrapper so lucide import stays inline */
function CoinsIcon(props) {
  return <svg {...props} viewBox="0 0 24 24" fill="none" className={props.className}><path d="M12 3v3M12 18v3M4.5 8.5a7.5 7.5 0 0115 0M4.5 15.5a7.5 7.5 0 0115 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
