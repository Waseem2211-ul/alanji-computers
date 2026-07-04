import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, ShieldCheck, 
  MessageCircle, Facebook, Instagram, Linkedin, Youtube, ArrowUpRight
} from 'lucide-react';
import { ContactInquiry } from '../types';

interface ContactProps {
  onAddInquiry: (inquiry: ContactInquiry) => void;
}

export default function Contact({ onAddInquiry }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!name || !phone || !message) {
      setErrorMsg('Mandatory inputs missing. Name, Active Phone, and Message description are required.');
      return;
    }

    const formattedTime = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const newInquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name,
      email: email || 'no-email@alanji.in',
      phone,
      message,
      status: 'Unread',
      createdAt: formattedTime
    };

    onAddInquiry(newInquiry);

    // Reset Form
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSuccessMsg('Your message has been captured successfully! Our help desk representative will call or email you within 2 hours.');
  };

  const handleWhatsAppChat = () => {
    // Standard Indian mobile number WhatsApp redirect format
    const number = '919884292211';
    const text = encodeURIComponent('Hello Alanji Computers and Services! I visited your website and would like to inquire about computer repair / CCTV solutions.');
    window.open(`https://wa.me/${number}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="relative bg-brand-bg py-24 font-sans border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase block mb-2 font-mono">Connect Desk</span>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Contact Our Support Desk
          </h2>
          <p className="mt-2 text-xs text-gray-500 leading-relaxed max-w-xl mx-auto">
            Our diagnostic team is standing by. Reach us via phone, email, WhatsApp, or drop by our service workshop.
          </p>
          <div className="h-1 w-12 bg-cyan-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-details-grid">
          
          {/* Left Column: Details & Map representation */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contacts */}
            <div className="rounded-none border border-gray-800 bg-brand-panel/30 p-5 space-y-4">
              <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-gray-500 border-b border-gray-800 pb-2">Business Communications</h3>
              
              <div className="space-y-4 font-sans">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-gray-500 block">Active Hotline Line</span>
                    <a href="tel:+919884292211" className="text-sm font-bold text-white hover:text-cyan-400 transition-colors font-mono">+91 9884292211</a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-gray-500 block">Corporate Support Email</span>
                    <a href="mailto:alanjiwaseem@gmail.com" className="text-sm font-bold text-white hover:text-cyan-400 transition-colors font-mono">alanjiwaseem@gmail.com</a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-gray-500 block">Service Workshop Address</span>
                    <span className="text-xs text-gray-400 leading-relaxed block">
                      No. 45, Ground Floor, Computer Hub Chambers, Ritchie Street Road, Chennai - 600002, Tamil Nadu, India.
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-gray-500 block">Diagnostic Center timing</span>
                    <span className="text-xs font-bold text-gray-300 block">Monday to Saturday: 9:30 AM — 7:30 PM</span>
                    <span className="text-[10px] text-gray-500 block mt-0.5">Closed on Sundays & National Holidays</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Call out */}
            <button
              onClick={handleWhatsAppChat}
              className="w-full flex items-center justify-center gap-2.5 py-3 rounded-none bg-green-600 hover:bg-green-500 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              id="whatsapp-chat-button"
            >
              <MessageCircle className="h-4.5 w-4.5 fill-current" />
              Chat Live on WhatsApp Direct
            </button>

            {/* Map Frame Graphic */}
            <div className="rounded-none border border-gray-800 bg-brand-panel/20 p-5 space-y-3 relative overflow-hidden">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-500 font-bold uppercase">Dynamic Map Location</span>
                <span className="text-cyan-400">Ritchie Street Hub</span>
              </div>
              
              {/* Mock Styled Dark Map visual container */}
              <div className="h-36 rounded-none border border-gray-800 bg-brand-bg flex flex-col justify-center items-center text-center p-4 relative" id="map-mock-canvas">
                <div className="absolute inset-0 bg-[radial-gradient(#111_1px,transparent_1px)] bg-[size:16px_16px] opacity-30" />
                
                {/* Visual Location Target */}
                <div className="relative z-10 space-y-1">
                  <div className="h-2 w-2 rounded-full bg-cyan-500 animate-ping mx-auto" />
                  <MapPin className="h-5 w-5 text-cyan-400 mx-auto" />
                  <span className="block text-[10px] text-gray-200 font-extrabold uppercase font-sans tracking-wide">Alanji HQ Station</span>
                  <span className="block text-[8px] text-gray-500 font-mono mt-0.5">Lat: 13.0645° N | Lon: 80.2694° E</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-gray-500">
                <span>Ritchie Street Computer Market</span>
                <button 
                  onClick={() => window.open('https://maps.google.com/?q=Ritchie+Street+Chennai+Computer+Market', '_blank')}
                  className="text-cyan-400 font-bold hover:underline inline-flex items-center gap-0.5 cursor-pointer font-sans"
                >
                  Open Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Message submission Form */}
          <div className="lg:col-span-7 rounded-none border border-gray-800 bg-brand-panel p-6 shadow-2xl relative self-start" id="contact-form-box">
            
            <div className="flex items-center gap-2.5 border-b border-gray-800 pb-4 mb-6">
              <div className="flex h-10 w-10 items-center justify-center bg-brand-sub border border-gray-800 text-cyan-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Leave an Instant Message</h3>
                <p className="text-[10px] text-gray-500">Fill out fields to trigger direct technical callback.</p>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-messages-form">
              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dinesh Kumar"
                  className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Contact Mobile *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 94441 23456"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. dinesh@gmail.com"
                    className="w-full rounded-none bg-brand-box border border-gray-800 px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider font-semibold text-gray-500 block mb-1">Message Description *</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe details of your requirements, accessories models, or CCTV installation floor layout..."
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
                id="contact-submit-btn"
              >
                <Send className="h-4 w-4" />
                Send Inquiry Note
              </button>
            </form>

            {/* Security Badge mention */}
            <div className="mt-6 pt-4 border-t border-gray-800 text-center flex items-center justify-center gap-1.5 text-[10px] text-gray-500">
              <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0" />
              This connection is protected with SSL AES-256 Transport Level Encryption.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
