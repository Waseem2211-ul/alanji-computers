import React, { useState, useEffect } from 'react';
import { Mail, Check, CreditCard, Send, Sparkles, Building, PhoneCall } from 'lucide-react';
import { ContactInquiry } from '../types';

interface PricingProps {
  onAddInquiry: (inquiry: ContactInquiry) => void;
  prefilledProduct: string;
  onClearPrefill: () => void;
}

export default function Pricing({ onAddInquiry, prefilledProduct, onClearPrefill }: PricingProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [quoteCategory, setQuoteCategory] = useState('CCTV Installation');
  const [budgetRange, setBudgetRange] = useState('₹10,000 - ₹50,000');
  const [message, setMessage] = useState('');
  
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Auto-fill custom specification if a product enquiry was clicked
  useEffect(() => {
    if (prefilledProduct) {
      setQuoteCategory('Computer Accessories');
      setMessage(`Hi Alanji Computers, I am interested in acquiring a custom quotation/bulk discount details for: "${prefilledProduct}". Please let me know current availability, dispatch terms, and warranty.`);
    }
  }, [prefilledProduct]);

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !phone || !message) {
      setErrorMsg('Mandatory inputs missing. Name, Active Phone, and Detailed Message are required.');
      return;
    }

    const formattedTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const newInquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name,
      email: email || 'no-email@alanji.in',
      phone,
      message: `[Category: ${quoteCategory} | Budget: ${budgetRange} | Co: ${company || 'Individual'}] ${message}`,
      status: 'Unread',
      createdAt: formattedTime
    };

    onAddInquiry(newInquiry);

    // Reset fields
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
    onClearPrefill();
    setSuccessMsg('Your custom quotation request has been compiled! Our commercial solutions head will call you shortly with your estimate.');
  };

  const cctvBundles = [
    {
      name: 'Essential Home Safety',
      price: '₹14,999',
      features: [
        '4x 2MP Hikvision Dome Cameras',
        '4-Channel NVR System',
        'Surveillance-grade 1TB Hard Drive',
        'Cat6 cabling + junction connectors',
        'Mobile App remote viewing setup',
        '1 Year on-site service warranty'
      ],
      tag: 'Best for Small Homes'
    },
    {
      name: 'Retail Shop Guardian',
      price: '₹29,999',
      features: [
        '8x 3MP CP Plus Bullet Cameras',
        '8-Channel HD DVR/NVR',
        'High-capacity 2TB Hard Drive',
        'Audio recording on cash counters',
        'Perimeter boundary alarm triggers',
        '1 Year on-site service warranty'
      ],
      tag: 'Best for Local Shops',
      featured: true
    }
  ];

  return (
    <section id="pricing" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      {/* Visual background element */}
      <div className="absolute right-0 bottom-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-500/5 blur-[90px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Cost Estimates</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Pricing & Dynamic Quote Center
          </h2>
          <p className="mt-2 text-xs text-gray-500 leading-relaxed max-w-xl mx-auto">
            Review our pre-configured security solution packages, or submit customized requirements for bulk workspace hardware discounts.
          </p>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Layout: Left Quote Request Form, Right Package pricing grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quote Request Form */}
          <div className="lg:col-span-7 rounded-none border border-gray-800 bg-brand-panel p-6 shadow-2xl relative" id="pricing-quote-box">
            <div className="flex items-center gap-2.5 border-b border-gray-800 pb-4 mb-6">
              <div className="flex h-10 w-10 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                <Sparkles className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Request a Customized Quote</h3>
                <p className="text-[10px] text-gray-500">Calculate budget estimates for corporate IT, Custom PC parts, or home CCTV cameras.</p>
              </div>
            </div>

            <form onSubmit={handleSubmitQuote} className="space-y-4" id="quote-request-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anand Sharma"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Mobile Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 99882 11221"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. anand@outlook.com"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Company/Institution (Optional)</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Tech Services Pvt Ltd"
                      className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Inquiry Category *</label>
                  <select
                    value={quoteCategory}
                    onChange={(e) => setQuoteCategory(e.target.value)}
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option>CCTV Installation</option>
                    <option>Computer Accessories</option>
                    <option>Custom PC Build</option>
                    <option>Annual Maintenance Contracts (AMC)</option>
                    <option>Enterprise IT & LAN Cabling</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Estimated Budget Range *</label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    <option>₹5,000 - ₹10,000</option>
                    <option>₹10,000 - ₹50,000</option>
                    <option>₹50,000 - ₹1,50,000</option>
                    <option>₹1,50,000 - ₹5,00,000</option>
                    <option>₹5,00,000+ (Corporate project)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Provide Requirements Specification *</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe details e.g., How many camera ports, length of cable estimation, list of required PC accessories (Keyboards, monitors)..."
                  rows={4}
                  className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              {errorMsg && (
                <div className="rounded-none bg-red-950/20 border border-red-500/20 p-3 text-xs text-red-400">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="rounded-none bg-green-950/20 border border-green-500/20 p-3 text-xs text-green-400 leading-relaxed">
                  {successMsg}
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer rounded-none"
                id="quote-submit-btn"
              >
                <Send className="h-4 w-4" />
                Transmit Quote Request
              </button>
            </form>
          </div>

          {/* Right Reference Packages & EMI details */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Package Cards */}
            {cctvBundles.map((pkg, idx) => (
              <div 
                key={idx} 
                className={`rounded-none border p-5 relative overflow-hidden ${
                  pkg.featured 
                    ? 'border-cyan-500/30 bg-cyan-950/10' 
                    : 'border-gray-800 bg-brand-panel'
                }`}
              >
                {/* Tag banner */}
                <span className="absolute top-2.5 right-3 bg-brand-sub border border-gray-800 text-[9px] font-bold text-cyan-400 px-2 py-0.5 rounded-none uppercase font-mono">
                  {pkg.tag}
                </span>

                <h4 className="text-xs font-extrabold text-white uppercase tracking-wide">{pkg.name}</h4>
                
                {/* Price Display */}
                <div className="my-3">
                  <span className="text-2xl font-extrabold text-cyan-400 font-mono">{pkg.price}</span>
                  <span className="text-[10px] text-gray-500 font-bold uppercase block">Complete All-Inclusive Kit</span>
                </div>

                {/* Features list */}
                <ul className="space-y-1.5 text-[11px] text-gray-400 border-t border-gray-800 pt-3">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 text-green-400 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* EMI & Financing Notice Box */}
            <div className="rounded-none border border-gray-800 bg-brand-panel/40 p-5 space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 border-b border-gray-800 pb-2.5">
                <CreditCard className="h-5 w-5" />
                <h4 className="text-xs font-bold uppercase tracking-wider">EMI & Flexible Financing</h4>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Security shouldn’t wait. We have partnered with top Indian financial institutions to provide seamless zero-cost EMIs starting from **₹999/month**.
              </p>
              <div className="flex flex-wrap gap-1.5 opacity-60">
                <span className="text-[9px] font-bold text-white bg-brand-box border border-gray-800 px-2 py-0.5 rounded-none font-mono">HDFC BANK</span>
                <span className="text-[9px] font-bold text-white bg-brand-box border border-gray-800 px-2 py-0.5 rounded-none font-mono">ICICI BANK</span>
                <span className="text-[9px] font-bold text-white bg-brand-box border border-gray-800 px-2 py-0.5 rounded-none font-mono">STATE BANK OF INDIA</span>
                <span className="text-[9px] font-bold text-white bg-brand-box border border-gray-800 px-2 py-0.5 rounded-none font-mono">BAJAJ FINSERV</span>
              </div>
            </div>

            {/* Quick Consultation line */}
            <div className="rounded-none border border-gray-800 bg-brand-panel p-5 text-center">
              <span className="text-[10px] text-gray-500 block uppercase font-mono mb-1">Or schedule a free site survey call:</span>
              <span className="text-md font-extrabold text-white font-mono block">📞 +91 9884292211</span>
              <p className="text-[10px] text-cyan-400 mt-1 font-sans">Free survey is valid across Chennai, Bangalore & Hyderabad regions.</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
