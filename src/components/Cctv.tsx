import React, { useState } from 'react';
import { 
  ShieldAlert, Eye, Smartphone, Wifi, Radio, Cpu, BellRing, 
  MapPin, CheckCircle, Video, Lock, HardDrive, Network
} from 'lucide-react';

export default function Cctv() {
  const [activeTab, setActiveTab] = useState<'home' | 'retail' | 'office' | 'warehouse'>('home');

  const useCases = {
    home: {
      title: 'Home & Residential Security',
      desc: 'Protect your loved ones, entryways, and compound lines. High-definition night color cameras with instant motion alerts directly to your phone.',
      cameras: '3-4 IP Cameras',
      features: ['2 Way Audio conversation', 'Infrared Human detection', 'Pet/vehicle recognition'],
      quote: 'Starting from ₹12,499 (Complete setup + 1TB storage)'
    },
    retail: {
      title: 'Retail Shop & Showrooms',
      desc: 'Monitor counter transactions, aisle activity, and prevent shoplifting. Discrete dome cameras paired with high speed pan-tilt-zoom cameras for point of sale focus.',
      cameras: '4-8 Dome & Bullet Cameras',
      features: ['POS terminal text overlays', 'Intruder audio sirens', 'Heat map density analytics'],
      quote: 'Starting from ₹18,999 (Complete setup + 2TB storage)'
    },
    office: {
      title: 'Corporate Office Premises',
      desc: 'Track employee attendance integration, secure entryways, server rooms, and record conference area safety with premium multi-channel NVR configurations.',
      cameras: '8-16 IP Dome Cameras',
      features: ['Face recognition triggers', 'Cloud backup support', 'Network separation security'],
      quote: 'Based on site floor survey'
    },
    warehouse: {
      title: 'Industrial Warehouses & Yards',
      desc: 'Heavy duty, weather-proof PTZ cameras with massive laser night-vision up to 150 meters. Complete perimeter virtual trip-wire alarms to capture intruders in pitch black darkness.',
      cameras: '16+ Bullet & Heavy Duty PTZs',
      features: ['Virtual tripwire analytics', 'ANPR (Number plate) tracking', 'Optical fiber transmission link'],
      quote: 'Based on enterprise project survey'
    }
  };

  const cctvTechSpecs = [
    {
      icon: Smartphone,
      title: 'Remote Viewing Client',
      desc: 'Watch pristine 4K video feeds on your iPhone, Android, or laptop via official cloud apps with low latency streaming.'
    },
    {
      icon: Eye,
      title: 'Starlight Night Vision',
      desc: 'Equipped with smart dual-light sensors to capture full-color visual proof even in zero ambient lighting conditions.'
    },
    {
      icon: BellRing,
      title: 'Smart AI Perimeter Detection',
      desc: 'Avoid false alarms from falling leaves or stray cats. AI algorithms specifically flag human or vehicle footprints.'
    },
    {
      icon: HardDrive,
      title: 'Heavy-Duty Surveillance HDD',
      desc: 'We only deploy professional-grade WD Purple or Seagate SkyHawk hard drives engineered for continuous 24/7 video writes.'
    }
  ];

  return (
    <section id="cctv" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Surveillance Tech</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            CCTV & Intelligent Security Solutions
          </h2>
          <p className="mt-2 text-xs text-gray-500 leading-relaxed max-w-xl mx-auto">
            Design, cabling, installation, and cloud-linking of high-definition security camera systems. We partner with global hardware providers to ensure premium quality.
          </p>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Highlight Section: Remote Viewing Mobile App Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-brand-panel rounded-none border border-gray-800 p-8">
          
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-block px-3 py-1 bg-brand-sub border border-gray-800 text-[10px] font-bold text-cyan-400 uppercase tracking-widest font-mono">
              Instant Remote App Link
            </div>
            <h3 className="text-2xl font-black text-white leading-tight uppercase">
              Your Entire Property, Right in the Palm of Your Hand
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Never worry about what is happening when you are traveling. Our professional security systems link securely to your smartphone, providing high-definition live feeds, multi-screen grids, instant motion push alerts, and history playbacks.
            </p>

            <div className="space-y-3 pt-2">
              <span className="flex items-center gap-2 text-xs text-gray-300">
                <CheckCircle className="h-4 w-4 text-cyan-400 shrink-0" />
                Dual-stream technology for crystal-clear view on slow 4G/5G links
              </span>
              <span className="flex items-center gap-2 text-xs text-gray-300">
                <CheckCircle className="h-4 w-4 text-cyan-400 shrink-0" />
                Two-Way Mic talking to interact with delivery personnel
              </span>
              <span className="flex items-center gap-2 text-xs text-gray-300">
                <CheckCircle className="h-4 w-4 text-cyan-400 shrink-0" />
                Multi-user sharing with separate password access gates
              </span>
            </div>
          </div>

          {/* Right Mobile Visual Preview column */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-md rounded-none border-4 border-gray-800 bg-brand-bg shadow-2xl p-3 aspect-[4/5] flex flex-col overflow-hidden" id="cctv-app-preview">
              
              {/* App header mock */}
              <div className="flex justify-between items-center px-2 pb-2.5 border-b border-gray-800 text-[10px] font-mono text-gray-500">
                <span className="text-cyan-400 font-bold font-mono uppercase tracking-wider">ALANJI SECURITY CLIENT</span>
                <span>🟢 Connected (Live)</span>
              </div>

              {/* Video Grid Mock (4 segments) */}
              <div className="grid grid-cols-2 gap-1.5 pt-3 flex-1">
                {/* Channel 1 */}
                <div className="relative rounded-none overflow-hidden bg-brand-box border border-gray-850">
                  <img 
                    src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=200" 
                    alt="Cam 1 Front Gate" 
                    className="w-full h-full object-cover filter brightness-50"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-1.5 left-1.5 bg-black/80 px-1.5 py-0.5 rounded-none text-[8px] font-mono text-white">CH-01: Main Gate</span>
                  <span className="absolute bottom-1.5 right-1.5 bg-cyan-500/80 text-black px-1.5 rounded-none text-[8px] font-mono font-bold uppercase animate-pulse">REC</span>
                </div>
                {/* Channel 2 */}
                <div className="relative rounded-none overflow-hidden bg-brand-box border border-gray-850">
                  <img 
                    src="https://images.unsplash.com/photo-1524143180211-17740d002d7b?auto=format&fit=crop&q=80&w=200" 
                    alt="Cam 2 Reception" 
                    className="w-full h-full object-cover filter brightness-50"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-1.5 left-1.5 bg-black/80 px-1.5 py-0.5 rounded-none text-[8px] font-mono text-white">CH-02: Office Inside</span>
                  <span className="absolute bottom-1.5 right-1.5 bg-cyan-500/80 text-black px-1.5 rounded-none text-[8px] font-mono font-bold uppercase animate-pulse">REC</span>
                </div>
                {/* Channel 3 */}
                <div className="relative rounded-none overflow-hidden bg-brand-box border border-gray-850">
                  <img 
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=200" 
                    alt="Cam 3 Parking" 
                    className="w-full h-full object-cover filter brightness-50"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-1.5 left-1.5 bg-black/80 px-1.5 py-0.5 rounded-none text-[8px] font-mono text-white">CH-03: Parking Lot</span>
                  <span className="absolute bottom-1.5 right-1.5 bg-cyan-500/80 text-black px-1.5 rounded-none text-[8px] font-mono font-bold uppercase animate-pulse">REC</span>
                </div>
                {/* Channel 4 */}
                <div className="relative rounded-none overflow-hidden bg-brand-box border border-gray-850">
                  <div className="absolute inset-0 bg-brand-bg flex flex-col items-center justify-center text-center p-2">
                    <Video className="h-5 w-5 text-gray-700 mb-1" />
                    <span className="text-[8px] font-mono text-gray-500">CH-04: Offline / Empty</span>
                    <span className="text-[7px] text-cyan-400 mt-1 cursor-pointer font-mono uppercase font-bold">➕ Tap to Add</span>
                  </div>
                </div>
              </div>

              {/* Control panels mock */}
              <div className="mt-3 border-t border-gray-800 pt-3 grid grid-cols-4 gap-2 text-center text-gray-500 text-[10px] font-semibold uppercase font-mono">
                <button className="py-1 rounded-none bg-brand-sub hover:bg-brand-box text-cyan-400 border border-gray-800 cursor-pointer">Grid 4x</button>
                <button className="py-1 rounded-none bg-brand-sub hover:bg-brand-box border border-gray-800 cursor-pointer">Audio On</button>
                <button className="py-1 rounded-none bg-brand-sub hover:bg-brand-box border border-gray-800 cursor-pointer">PTZ Dir</button>
                <button className="py-1 rounded-none bg-brand-sub hover:bg-brand-box border border-gray-800 cursor-pointer">Playback</button>
              </div>

            </div>
          </div>

        </div>

        {/* Use Cases Segment Selector */}
        <div className="space-y-8 mb-20" id="cctv-solutions-by-usecase">
          <div className="text-center">
            <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-gray-500">Tailored Security Solutions By Sector</h3>
          </div>

          {/* Sector Tabs */}
          <div className="flex justify-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
            {Object.keys(useCases).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer ${
                  activeTab === key
                    ? 'bg-cyan-500 text-black font-bold'
                    : 'bg-brand-box text-gray-400 border border-gray-800 hover:text-white hover:bg-brand-sub'
                }`}
              >
                {key} Sector
              </button>
            ))}
          </div>

          {/* Tab Content Panel */}
          <div className="rounded-none border border-gray-800 bg-brand-panel p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              <div className="md:col-span-8 space-y-4">
                <h4 className="text-lg font-bold text-white uppercase tracking-wide">
                  {useCases[activeTab].title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {useCases[activeTab].desc}
                </p>
                <div className="flex gap-4 text-xs font-mono">
                  <div>
                    <span className="text-gray-500 block">Recommended Density:</span>
                    <span className="font-semibold text-white">{useCases[activeTab].cameras}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Pricing Quote:</span>
                    <span className="font-semibold text-cyan-400">{useCases[activeTab].quote}</span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-gray-800 pt-4 md:pt-0 md:pl-8 space-y-2">
                <span className="text-[10px] uppercase font-mono text-gray-500 font-bold block mb-1">Standard AI Analytics Included:</span>
                {useCases[activeTab].features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                    <CheckCircle className="h-4 w-4 text-cyan-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Brand Badges Section */}
        <div className="pt-10 border-t border-gray-800 text-center space-y-6" id="cctv-partner-brands">
          <h4 className="text-[10px] uppercase font-mono tracking-widest font-bold text-gray-500">Authorized Sales, Cabling, & Installation Partners</h4>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 hover:opacity-80 transition-all duration-300">
            <span className="text-sm md:text-md font-extrabold text-white font-mono tracking-wider">HIKVISION</span>
            <span className="text-sm md:text-md font-extrabold text-white font-mono tracking-wider">CP PLUS</span>
            <span className="text-sm md:text-md font-extrabold text-white font-mono tracking-wider">DAHUA TECH</span>
            <span className="text-sm md:text-md font-extrabold text-white font-mono tracking-wider">HONEYWELL</span>
            <span className="text-sm md:text-md font-extrabold text-white font-mono tracking-wider">SECURE-EYE</span>
          </div>
        </div>

      </div>
    </section>
  );
}
