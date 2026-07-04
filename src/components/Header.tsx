import React, { useState, useEffect } from 'react';
import { Cpu, Menu, X, ShieldCheck, Key } from 'lucide-react';

interface HeaderProps {
  onOpenAdmin: () => void;
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
}

export default function Header({ onOpenAdmin, activeSection, onScrollToSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Products', id: 'products' },
    { label: 'Services', id: 'services' },
    { label: 'CCTV Solutions', id: 'cctv' },
    { label: 'Pricing', id: 'pricing' },
    { label: 'Blog', id: 'blog' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(id);
  };

  return (
    <header 
      id="main-app-header"
      className={`fixed top-0 left-0 z-40 w-full font-sans transition-all duration-300 ${
        isScrolled 
          ? 'bg-brand-panel/95 border-b border-gray-800 shadow-xl backdrop-blur-md py-3' 
          : 'bg-brand-panel/75 border-b border-gray-900/60 backdrop-blur-sm py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
            id="navbar-logo-btn"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/20">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-extrabold text-white uppercase tracking-wider">
                Alanji
              </span>
              <span className="block text-[10px] font-semibold text-cyan-400 tracking-widest uppercase">
                Computers & Services
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6" id="desktop-nav-menu">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeSection === link.id 
                    ? 'text-cyan-400 font-bold' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Quick Quote Button */}
            <button
              onClick={() => handleNavClick('pricing')}
              className="rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 text-xs font-bold uppercase tracking-wider shadow-md shadow-cyan-500/10 transition-all duration-200 cursor-pointer"
              id="navbar-quote-btn"
            >
              Get a Quote
            </button>

            {/* Hidden/Discreet Admin Login Portal Trigger */}
            <button
              onClick={onOpenAdmin}
              className="rounded-lg border border-gray-800 p-2 text-gray-500 hover:text-cyan-400 hover:bg-gray-950 transition-colors cursor-pointer"
              title="Admin Access Gateway"
              id="navbar-admin-trigger"
            >
              <Key className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Discreet Admin Login Key for Mobile */}
            <button
              onClick={onOpenAdmin}
              className="rounded-lg border border-gray-900 p-1.5 text-gray-500 hover:text-cyan-400 transition-colors cursor-pointer"
              title="Admin Portal"
            >
              <Key className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg border border-gray-800 bg-gray-950 p-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
              id="mobile-menu-toggle-btn"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-b border-gray-900 bg-black/95 px-4 pt-4 pb-6 space-y-3 shadow-2xl" id="mobile-nav-drawer">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`block w-full text-left px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                activeSection === link.id 
                  ? 'bg-cyan-950/40 text-cyan-400 border-l-2 border-cyan-500' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-900'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-gray-900">
            <button
              onClick={() => handleNavClick('pricing')}
              className="w-full rounded-xl bg-cyan-500 text-black py-2.5 text-xs font-bold uppercase tracking-wider text-center cursor-pointer"
            >
              Get a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
