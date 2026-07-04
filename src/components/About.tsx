import React from 'react';
import { Target, Eye, Compass, Award, ShieldAlert, HeartHandshake } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Award,
      title: 'Certified Expertise',
      desc: 'Our engineers are OEM certified for Cisco networking, Microsoft systems, and top tier CCTV camera configurations.'
    },
    {
      icon: ShieldAlert,
      title: 'Reliable Security Guarantee',
      desc: 'All installations are quality-audited. We use heavy duty cabling, secure power back-ups, and encrypted cloud setups.'
    },
    {
      icon: HeartHandshake,
      title: 'Customer-First Relationship',
      desc: 'Whether we are fixing a ₹500 keyboard or rolling out a multi-lakh AMC, your convenience and data safety are our top priorities.'
    }
  ];

  return (
    <section id="about" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Our Legacy</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            About Alanji Computers And Services
          </h2>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Story, Vision, Mission Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Text/Content */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white tracking-wide uppercase">
              Empowering India’s Digital Security & Computer Infrastructure Since 2012
            </h3>
            
            <p className="text-sm leading-relaxed text-gray-400">
              Founded as a small computer maintenance center, **Alanji Computers And Services** has grown into one of India’s most trusted technical consulting, sales, and CCTV installation brands. We specialize in matching premium-performance computer components with highly dependable surveillance solutions.
            </p>
            <p className="text-sm leading-relaxed text-gray-400">
              We understand that technology isn’t just about hardware; it is about keeping your families safe, your business databases online, and your creative workstations running at peak capacity. That is why our custom solutions are built specifically for local environments, ensuring robust thermal endurance, lightning-fast repairs, and secure remote viewing streams.
            </p>

            {/* Mission & Vision Mini Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="rounded-none border border-gray-800 bg-brand-panel p-4">
                <div className="flex items-center gap-2 text-cyan-400 mb-2 font-mono">
                  <Target className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Our Mission</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  To provide seamless, high-integrity IT support and enterprise-grade CCTV security surveillance that gives every business and homeowner absolute peace of mind.
                </p>
              </div>

              <div className="rounded-none border border-gray-800 bg-brand-panel p-4">
                <div className="flex items-center gap-2 text-cyan-400 mb-2 font-mono">
                  <Eye className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Our Vision</span>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  To remain the premier pan-India choice for secure digital architecture, integrating AI and cloud analytics to deliver smart, responsive defense networks.
                </p>
              </div>
            </div>
          </div>

          {/* Visual Display side */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-none blur-xl -z-10" />
            <div className="rounded-none border border-gray-800 bg-brand-box p-6 space-y-6">
              <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-gray-500">Why Customers Rely On Us</h4>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400 font-bold text-xs font-mono">
                    01
                  </span>
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Direct OEM Sourcing</h5>
                    <p className="text-xs text-gray-500 mt-1">We bypass unauthorized middle-men to source directly from brands like Hikvision, Logitech, Corsair, and Crucial. No grey-market duplicates.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400 font-bold text-xs font-mono">
                    02
                  </span>
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">Lifetime Support Desk</h5>
                    <p className="text-xs text-gray-500 mt-1">Our on-site installation customers receive direct line support for router changes, application configurations, or camera alignment updates.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400 font-bold text-xs font-mono">
                    03
                  </span>
                  <div>
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider">100% Transparency Guarantee</h5>
                    <p className="text-xs text-gray-500 mt-1">We record detailed diagnostic logs for software and hardware repairs. You approve prices before any part is purchased or configured.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Three core values list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-800">
          {values.map((v, i) => (
            <div key={i} className="rounded-none border border-gray-800 bg-brand-panel/40 p-5 hover:border-cyan-500/20 transition-all duration-300">
              <div className="flex h-10 w-10 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400 mb-4">
                <v.icon className="h-4.5 w-4.5" />
              </div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">{v.title}</h4>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
