import React, { useState } from 'react';
import { Cpu, ShieldCheck, Network, DatabaseBackup, Wrench, Check, CalendarCheck, Calendar, PhoneCall } from 'lucide-react';
import { COMPUTER_SERVICES } from '../data/initialData';
import { ServiceBooking } from '../types';

interface ServicesProps {
  onAddBooking: (booking: ServiceBooking) => void;
}

export default function Services({ onAddBooking }: ServicesProps) {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Hardware Diagnosis & Upgrade');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Icon mapping
  const iconMap: { [key: string]: any } = {
    Cpu: Cpu,
    ShieldCheck: ShieldCheck,
    Network: Network,
    DatabaseBackup: DatabaseBackup,
    Wrench: Wrench
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!customerName || !phone || !preferredDate) {
      setErrorMsg('Mandatory inputs missing. Name, active Phone, and Appointment Date are required.');
      return;
    }

    const formattedTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const newBooking: ServiceBooking = {
      id: `book-${Date.now()}`,
      customerName,
      email: email || 'no-email@alanji.in',
      phone,
      serviceType,
      preferredDate,
      message,
      status: 'Pending',
      createdAt: formattedTime
    };

    onAddBooking(newBooking);

    // Reset Form
    setCustomerName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setMessage('');
    setSuccessMsg('Your service booking has been registered! Our chief technician will call you within 2 hours to confirm your time slot.');
  };

  return (
    <section id="services" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Technical Desk</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Computer & IT Infrastructure Services
          </h2>
          <p className="mt-2 text-xs text-gray-500 leading-relaxed max-w-xl mx-auto">
            Authorized repairs, system optimizations, and enterprise networking executed with quick turn-around speeds. We support both home on-site visits and corporate workspace deployments.
          </p>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        {/* Layout split: Left listed services, Right booking form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Services Cards Stack */}
          <div className="space-y-4">
            {COMPUTER_SERVICES.map((s) => {
              const IconComponent = iconMap[s.icon] || Cpu;
              return (
                <div 
                  key={s.id} 
                  className="rounded-none border border-gray-800 bg-brand-panel p-5 hover:border-cyan-500/15 transition-all duration-300 flex gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-brand-sub text-cyan-400 border border-gray-800">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">{s.name}</h3>
                      <span className="text-[10px] font-mono font-bold text-cyan-400 bg-brand-sub border border-gray-800 px-2 py-0.5 rounded-none">
                        {s.priceText}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{s.description}</p>
                    
                    {/* Features checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1.5 border-t border-gray-800">
                      {s.features.map((feat, i) => (
                        <span key={i} className="flex items-center gap-1.5 text-[10px] text-gray-400">
                          <Check className="h-3 w-3 text-cyan-400" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Service Booking Request Form */}
          <div className="rounded-none border border-gray-800 bg-brand-panel p-6 shadow-2xl relative self-start" id="services-booking-box">
            {/* Background design glow */}
            <div className="absolute top-0 right-0 h-16 w-16 bg-cyan-500/5 blur-xl pointer-events-none" />

            <div className="flex items-center gap-2.5 border-b border-gray-800 pb-4 mb-6">
              <div className="flex h-10 w-10 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Book a Technical Service</h3>
                <p className="text-[10px] text-gray-500">Request on-site diagnostic or scheduled repair callbacks.</p>
              </div>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4" id="services-booking-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Contact Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98842 92211"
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
                    placeholder="e.g. ramesh@gmail.com"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Appointment Date *</label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Select Service Type *</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full rounded-none bg-brand-box border border-gray-800 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                >
                  <option>Hardware Diagnosis & Upgrade</option>
                  <option>Enterprise Wi-Fi/LAN Networking</option>
                  <option>Advanced Data Recovery</option>
                  <option>OS Installation & Malware Cleanup</option>
                  <option>Corporate AMC Contract Quote</option>
                  <option>Custom Built Gaming Station Setup</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Describe Issue / Upgrade Requirements (Optional)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Laptop keeps rebooting; need SSD upgrade from HDD, please backup files..."
                  rows={3}
                  className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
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
                id="booking-submit-btn"
              >
                <Calendar className="h-4 w-4" />
                Schedule Diagnostic Visit
              </button>
            </form>

            {/* Quick Contact Line */}
            <div className="mt-4 pt-3 border-t border-gray-800 text-center">
              <p className="text-[10px] text-gray-500 flex items-center justify-center gap-1 font-sans">
                <PhoneCall className="h-3 w-3 text-cyan-400" />
                Emergency on-site request? Talk instantly at:
                <span className="font-bold text-white font-mono">+91 9884292211</span>
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
