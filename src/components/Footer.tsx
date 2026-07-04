import React, { useState } from 'react';
import { ShieldCheck, Mail, Key, Cpu, Sparkles, X, AlertCircle } from 'lucide-react';

interface FooterProps {
  onOpenAdmin: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onOpenAdmin, onScrollToSection }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState('');
  const [activeLegalPage, setActiveLegalPage] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterEmail('');
    setSubscribedMsg('Thank you! You are subscribed to Alanji security bulletins.');
    setTimeout(() => {
      setSubscribedMsg('');
    }, 4000);
  };

  return (
    <footer className="relative bg-brand-bg border-t border-gray-800 font-sans text-gray-400 py-16" id="app-main-footer">
      {/* Background design grids */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#111_1px,transparent_1px)] bg-[size:32px_32px] opacity-20 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Grid: Info, Links, Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                <Cpu className="h-4.5 w-4.5" />
              </div>
              <span className="text-xs font-bold text-white uppercase tracking-wider block">
                Alanji Computers And Services
              </span>
            </div>
            
            <p className="text-xs leading-relaxed text-gray-500">
              India’s premier partner for authentic computer accessories, high-performance workstation upgrades, expert repair services, and commercial CCTV AI surveillance systems. ISO 9001 certified security specialists.
            </p>

            <div className="flex items-center gap-2 text-[10px] text-gray-500">
              <ShieldCheck className="h-4.5 w-4.5 text-cyan-400 shrink-0" />
              <span>Certified Ritchie Street Security Dealer</span>
            </div>
          </div>

          {/* Quick Navigational Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-white block mb-3">Sections</span>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => onScrollToSection('home')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">Home Base</button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('about')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">About Core</button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('products')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">IT Catalog</button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('services')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">Repairs & Desk</button>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-white block mb-3">Enterprise</span>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => onScrollToSection('cctv')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">CCTV Solutions</button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('pricing')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">Quote Center</button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('faq')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">FAQs Help</button>
                </li>
                <li>
                  <button onClick={() => onScrollToSection('contact')} className="hover:text-cyan-400 transition-colors cursor-pointer text-left">Contact Desk</button>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter subscription */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-white block">Security Bulletins</span>
            <p className="text-xs text-gray-500 leading-relaxed">
              Subscribe to receive curated advice on security vulnerability warnings, hardware firmware upgrades, and retail CCTV promotions.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2" id="newsletter-footer-form">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="e.g. manager@firm.in"
                className="flex-1 rounded-none bg-brand-box border border-gray-800 px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="rounded-none bg-brand-sub hover:bg-cyan-500 text-cyan-400 hover:text-black border border-gray-800 px-4 py-1.5 text-xs font-bold uppercase cursor-pointer"
                id="newsletter-subscribe-btn"
              >
                Join
              </button>
            </form>

            {subscribedMsg && (
              <span className="block text-[10px] text-green-400 font-semibold">{subscribedMsg}</span>
            )}
          </div>

        </div>

        {/* Legal Policies & Admin Gate & Payment Icons Row */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Legal policy links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
            <button onClick={() => setActiveLegalPage('Terms & Conditions')} className="hover:text-cyan-400 cursor-pointer">Terms</button>
            <span>•</span>
            <button onClick={() => setActiveLegalPage('Privacy Policy')} className="hover:text-cyan-400 cursor-pointer">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => setActiveLegalPage('Return & Refund Policy')} className="hover:text-cyan-400 cursor-pointer">Return Guidelines</button>
            <span>•</span>
            <button onClick={() => setActiveLegalPage('Shipping Policy')} className="hover:text-cyan-400 cursor-pointer">Shipping Terms</button>
          </div>

          {/* Payment providers */}
          <div className="flex items-center gap-3 opacity-40">
            <span className="text-[8px] font-mono tracking-widest text-white">SECURE UPI</span>
            <span className="text-[9px] font-extrabold text-white font-mono">RUPAY</span>
            <span className="text-[9px] font-extrabold text-white font-mono">GPAY</span>
            <span className="text-[9px] font-extrabold text-white font-mono">PAYTM</span>
            <span className="text-[9px] font-extrabold text-white font-mono">VISA</span>
            <span className="text-[9px] font-extrabold text-white font-mono">MASTERCARD</span>
          </div>

        </div>

        {/* Brand Copyright & Discreet Admin Link */}
        <div className="pt-4 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 font-semibold uppercase tracking-widest">
          <span>
            © 2026 ALANJI COMPUTERS AND SERVICES. ALL RIGHTS RESERVED.
          </span>
          
          {/* Discreet Admin Link */}
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 hover:text-cyan-500 text-gray-700 transition-colors cursor-pointer focus:outline-none"
            title="System Operator Access Only"
            id="footer-admin-link"
          >
            <Key className="h-3 w-3" />
            Operator Access
          </button>
        </div>

      </div>

      {/* Elegant Custom Modal for Legal Docs */}
      {activeLegalPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-brand-panel border border-gray-800 rounded-none max-w-lg w-full shadow-2xl relative">
            <div className="p-6 md:p-8 space-y-4">
              
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4.5 w-4.5 text-cyan-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    {activeLegalPage}
                  </h3>
                </div>
                <button 
                  onClick={() => setActiveLegalPage(null)}
                  className="text-gray-400 hover:text-white p-1 cursor-pointer"
                  title="Close Modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-gray-400 leading-relaxed font-sans">
                <p>
                  This official document serves as the regulatory layout for <strong>Alanji Computers and Services</strong>, operated inside the Chennai computer trade market.
                </p>
                {activeLegalPage === 'Terms & Conditions' && (
                  <p>
                    All diagnostic fees, accessories deliveries, and surveillance cabling projects comply strictly with the consumer service mandates under the India IT Act. Warranty policies are tied directly to authorized brand partnerships (Hikvision, CP Plus, Western Digital).
                  </p>
                )}
                {activeLegalPage === 'Privacy Policy' && (
                  <p>
                    User contact credentials compiled on our request forms or live chat systems are encrypted with local AES-256 standards. We never sell, lease, or lease consumer diagnostic histories to third-party ad networks.
                  </p>
                )}
                {activeLegalPage === 'Return & Refund Policy' && (
                  <p>
                    Peripherals and unopened computer accessories can be exchanged or returned within 7 days of invoice generation. CCTV setups, customized structured cabling runs, and on-site repair configurations are subject to standard inspection terms prior to any commercial refund payouts.
                  </p>
                )}
                {activeLegalPage === 'Shipping Policy' && (
                  <p>
                    Deliveries of accessories are routed through trusted express freight links across India. Installation services are dispatched physically in Chennai, Bangalore, and Hyderabad regions within 24 to 48 hours of site survey validation.
                  </p>
                )}
                <p className="text-[10px] text-cyan-400 font-mono">
                  ISO 9001:2015 REGISTERED SECURITY SYSTEMS INTEGRATOR
                </p>
              </div>

              <div className="pt-4 border-t border-gray-800 flex justify-end">
                <button 
                  onClick={() => setActiveLegalPage(null)}
                  className="bg-brand-sub hover:bg-brand-box text-cyan-400 font-bold text-xs uppercase tracking-wider py-1.5 px-5 border border-gray-800 cursor-pointer rounded-none"
                >
                  Acknowledge
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </footer>
  );
}
