import React from 'react';
import { ShoppingBag, CalendarClock, Shield, Star, Users, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-bg py-24 font-sans"
    >
      {/* Background Graphic Patterns & Glow Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#141417_1px,transparent_1px),linear-gradient(to_bottom,#141417_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70" />
      
      {/* Ambient background blur circles */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center mt-8">
        {/* Top Mini Tagline */}
        <div className="inline-block px-3 py-1 bg-cyan-900/30 border border-cyan-800 text-cyan-400 text-[10px] uppercase font-bold tracking-widest mb-6">
          Est. 2012 • ISO Certified IT & CCTV Security Specialist
        </div>

        {/* Main H1 Headline */}
        <h1 className="max-w-4xl mx-auto text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-7xl uppercase leading-none">
          EMPOWERING DIGITAL CORE <br/>
          <span className="text-cyan-500">
            SECURING VALUABLE SPACES
          </span>
        </h1>

        {/* Short Paragraph Description */}
        <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-gray-400 sm:text-sm tracking-wide">
          From high-performance workstation upgrades and expert repair services to enterprise-grade AI CCTV camera setups,
          Alanji Computers And Services delivers world-class hardware reliability engineered for the modern workspace.
        </p>

        {/* Call to Actions (CTAs) */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => onScrollToSection('products')}
            className="px-6 py-3 bg-white hover:bg-gray-100 text-black font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
            id="hero-explore-products-btn"
          >
            Explore Products
          </button>
          <button
            onClick={() => onScrollToSection('services')}
            className="px-6 py-3 border border-gray-700 hover:border-cyan-500 text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer"
            id="hero-book-service-btn"
          >
            Book a Service
          </button>
        </div>

        {/* Live Grid Visual Highlight */}
        <div className="mt-16 relative mx-auto max-w-4xl border border-gray-800 bg-brand-card/40 p-1 shadow-2xl">
          <div className="overflow-hidden aspect-video relative max-h-[360px]">
            <img 
              src="https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=1200" 
              alt="CCTV Security Room and Computer Services"
              className="w-full h-full object-cover filter brightness-50"
              referrerPolicy="no-referrer"
            />
            {/* Visual Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-[#0F1012]/90 rounded-none p-4 border border-gray-800 text-left">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-cyan-400">Live Project Showcase</span>
                <p className="text-xs font-bold text-white mt-0.5">Commercial 32-Cam NVR Integration & LAN Setup — Bangalore, IN</p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 rounded bg-green-950 px-2 py-0.5 text-[9px] font-mono text-green-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-ping" />
                Active Monitor
              </span>
            </div>
          </div>
        </div>

        {/* Trust Indicators / Stats */}
        <div className="mt-16 border-t border-gray-800 pt-10" id="hero-trust-indicators">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-brand-panel/60 p-6 border border-gray-800 text-center">
              <p className="text-3xl font-black text-white font-display">12+ YEARS</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 font-mono">Local Experience</p>
            </div>
            <div className="bg-brand-panel/60 p-6 border border-gray-800 text-center">
              <p className="text-3xl font-black text-white font-display">15K+</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 font-mono">Clients Served</p>
            </div>
            <div className="bg-brand-panel/60 p-6 border border-gray-800 text-center">
              <p className="text-3xl font-black text-white font-display">45+ CITIES</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 font-mono">Pan-India Support</p>
            </div>
            <div className="bg-brand-panel/60 p-6 border border-gray-800 text-center">
              <p className="text-3xl font-black text-white font-display">4.9 / 5</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 font-mono">Top Rated Service</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
