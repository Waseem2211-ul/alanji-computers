import React, { useState } from 'react';
import { Star, ShieldAlert, BadgeCheck, Zap, Heart, ChevronLeft, ChevronRight, Projector, Camera, Server, Network } from 'lucide-react';
import { TESTIMONIALS } from '../data/initialData';

export default function Trust() {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const pastProjects = [
    {
      title: 'Residential Villa Complex',
      location: 'Adyar, Chennai',
      icon: Camera,
      desc: 'Complete deployment of 28 Hikvision ColorVu IP cameras, structured underground optical-fiber cabling, NVR with dual hard drive redundancy, and remote security desk integration.',
      achievement: '100% Perimeter coverage with virtual lines'
    },
    {
      title: 'E-Commerce Storage Yard',
      location: 'Secunderabad, Hyderabad',
      icon: Server,
      desc: 'IT server cabinet organization, Cat6 Gigabit Ethernet backbone routing for 45 terminals, and 12 bullet security cameras with offline UPS battery backup backup.',
      achievement: 'Zero frame drop under peak server traffic'
    },
    {
      title: 'Vibrant Coworking Hub',
      location: 'Koramangala, Bangalore',
      icon: Network,
      desc: 'Seamless mesh Wi-Fi routing across three storeys, custom network access controls for guests, and 8 discrete indoor PTZ cameras for transaction transparency.',
      achievement: 'Supports 120+ active connected devices daily'
    }
  ];

  const handleNextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="trust" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Proven Track Record</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Why India Trusts Alanji Computers
          </h2>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Dynamic Showcase of Past CCTV & IT Projects */}
        <div className="space-y-8 mb-20" id="past-projects-portfolio">
          <div className="text-center">
            <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-gray-500 mb-6">Recent Installation Deliveries</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastProjects.map((p, idx) => {
              const ProjectIcon = p.icon;
              return (
                <div 
                  key={idx} 
                  className="rounded-none border border-gray-800 bg-brand-panel p-6 flex flex-col justify-between hover:border-cyan-500/15 transition-all duration-300"
                >
                  <div className="space-y-4 font-sans">
                    <div className="flex h-10 w-10 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                      <ProjectIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-cyan-500 font-bold tracking-wide">{p.location}</span>
                      <h4 className="text-sm font-extrabold text-white mt-1 uppercase tracking-wide">{p.title}</h4>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-gray-800 font-sans">
                    <span className="text-[9px] font-mono text-gray-500 block uppercase font-bold">Key Project Win:</span>
                    <span className="text-xs text-green-400 font-semibold">🏆 {p.achievement}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="rounded-none border border-gray-800 bg-brand-panel p-8 max-w-4xl mx-auto" id="customer-reviews-carousel">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Verified Reviews</span>
            <h3 className="text-lg font-bold text-white uppercase tracking-wide">Customer Testimonials</h3>
          </div>

          {/* Testimonial Active Display */}
          <div className="relative px-2 md:px-8 text-center min-h-[160px] flex flex-col justify-center font-sans">
            <p className="text-sm md:text-base text-gray-300 italic leading-relaxed max-w-2xl mx-auto">
              "{TESTIMONIALS[activeReviewIndex].text}"
            </p>
            
            {/* Stars */}
            <div className="flex justify-center gap-1 mt-6 text-amber-400">
              {Array.from({ length: TESTIMONIALS[activeReviewIndex].rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>

            {/* Author */}
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mt-3">
              {TESTIMONIALS[activeReviewIndex].name}
            </h4>
            <p className="text-[10px] text-gray-500 font-mono mt-0.5">
              {TESTIMONIALS[activeReviewIndex].role} — {TESTIMONIALS[activeReviewIndex].location}, India
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex justify-center gap-4 mt-8 pt-6 border-t border-gray-800 font-mono">
            <button
              onClick={handlePrevReview}
              className="flex h-9 w-9 items-center justify-center rounded-none border border-gray-800 bg-brand-sub text-gray-400 hover:text-white hover:bg-brand-box transition-colors cursor-pointer"
              title="Previous Testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1.5" id="carousel-indicators">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveReviewIndex(i)}
                  className={`h-1.5 transition-all duration-200 cursor-pointer ${
                    activeReviewIndex === i ? 'w-5 bg-cyan-500 rounded-none' : 'w-1.5 bg-gray-800 rounded-none'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={handleNextReview}
              className="flex h-9 w-9 items-center justify-center rounded-none border border-gray-800 bg-brand-sub text-gray-400 hover:text-white hover:bg-brand-box transition-colors cursor-pointer"
              title="Next Testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
