import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Catalog from './components/Catalog';
import Services from './components/Services';
import Cctv from './components/Cctv';
import Trust from './components/Trust';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPortal from './components/AdminPortal';
import ChatbotWidget from './components/ChatbotWidget';

import { Product, ServiceBooking, ContactInquiry } from './types';
import { INITIAL_PRODUCTS } from './data/initialData';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [bookings, setBookings] = useState<ServiceBooking[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  // Load and sync dynamic data from LocalStorage
  useEffect(() => {
    // 1. Catalog Products
    const savedProducts = localStorage.getItem('alanji_products_catalog');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('alanji_products_catalog', JSON.stringify(INITIAL_PRODUCTS));
    }

    // 2. Service Bookings
    const savedBookings = localStorage.getItem('alanji_bookings_list');
    if (savedBookings) {
      setBookings(JSON.parse(savedBookings));
    } else {
      const initialBookings: ServiceBooking[] = [
        {
          id: 'book-1',
          customerName: 'Rajesh Nair',
          email: 'rajesh@apex.com',
          phone: '+91 94441 23456',
          serviceType: 'Enterprise Wi-Fi/LAN Networking',
          preferredDate: '2026-07-05',
          message: 'Need dual-band router setup and structured cabling for 12 workspace terminals.',
          status: 'Pending',
          createdAt: '2026-07-01 11:30 AM'
        },
        {
          id: 'book-2',
          customerName: 'Aishwarya Sen',
          email: 'aishwarya@gmail.com',
          phone: '+91 98840 98765',
          serviceType: 'Hardware Diagnosis & Upgrade',
          preferredDate: '2026-07-03',
          message: 'MacBook Air complete thermal cleaning and SSD high speed storage expansion.',
          status: 'Confirmed',
          createdAt: '2026-07-02 08:15 AM'
        }
      ];
      setBookings(initialBookings);
      localStorage.setItem('alanji_bookings_list', JSON.stringify(initialBookings));
    }

    // 3. Customer Enquiries
    const savedInquiries = localStorage.getItem('alanji_inquiries_list');
    if (savedInquiries) {
      setInquiries(JSON.parse(savedInquiries));
    } else {
      const initialInquiries: ContactInquiry[] = [
        {
          id: 'inq-1',
          name: 'Vikram Singh',
          email: 'vikram@mumbai-logistics.in',
          phone: '+91 91122 33445',
          message: '[Category: CCTV Installation | Budget: ₹50,000 - ₹1,50,000 | Co: Mumbai Logistics] Custom quote request for heavy-duty yard security. We require 8 Bullet weather-proof cameras with motion infrared + DVR recording setup.',
          status: 'Unread',
          createdAt: '2026-07-02 10:45 AM'
        },
        {
          id: 'inq-2',
          name: 'Siddharth Rao',
          email: 'sid@pixels.co',
          phone: '+91 98401 23456',
          message: '[Category: Custom PC Build | Budget: ₹1,50,000 - ₹5,00,000 | Co: Pixel Studios] Design workstation configuration: AMD Ryzen 9 7900X, 64GB DDR5, Nvidia RTX 4080. Need dispatch options and tax receipt copy.',
          status: 'Resolved',
          createdAt: '2026-07-01 02:20 PM'
        }
      ];
      setInquiries(initialInquiries);
      localStorage.setItem('alanji_inquiries_list', JSON.stringify(initialInquiries));
    }
  }, []);

  // Update localStorage when Catalog is edited inside Admin Portal
  const updateProductsAndPersist = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem('alanji_products_catalog', JSON.stringify(updatedProducts));
  };

  // Update localStorage when Service Booking is created or status altered
  const updateBookingsAndPersist = (updatedBookings: ServiceBooking[]) => {
    setBookings(updatedBookings);
    localStorage.setItem('alanji_bookings_list', JSON.stringify(updatedBookings));
  };

  // Update localStorage when Inquiry is added or resolved
  const updateInquiriesAndPersist = (updatedInquiries: ContactInquiry[]) => {
    setInquiries(updatedInquiries);
    localStorage.setItem('alanji_inquiries_list', JSON.stringify(updatedInquiries));
  };

  // Add Booking
  const handleAddBooking = (newBooking: ServiceBooking) => {
    const updated = [newBooking, ...bookings];
    updateBookingsAndPersist(updated);
  };

  // Add Inquiry
  const handleAddInquiry = (newInquiry: ContactInquiry) => {
    const updated = [newInquiry, ...inquiries];
    updateInquiriesAndPersist(updated);
  };

  // Handle Catalog Enquire Now click
  const handleCatalogEnquireClick = (productName: string) => {
    setPrefilledProduct(productName);
    // Smooth scroll down to quote request section
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to section helper
  const handleScrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  // Intersection observer to automatically highlight active section in Navbar
  useEffect(() => {
    const sections = ['home', 'about', 'products', 'services', 'cctv', 'pricing', 'blog', 'contact'];
    
    const handleScrollObserver = () => {
      const scrollPosition = window.scrollY + 200; // Offset for header height
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollObserver);
    return () => window.removeEventListener('scroll', handleScrollObserver);
  }, []);

  return (
    <div className="min-h-screen bg-black text-gray-200 selection:bg-cyan-500 selection:text-black">
      
      {/* Sticky Top Navbar */}
      <Header 
        onOpenAdmin={() => setIsAdminOpen(true)} 
        activeSection={activeSection} 
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Sections */}
      <main>
        {/* Section 1: Hero */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Section 2: About Us */}
        <About />

        {/* Section 3: Accessories Catalog */}
        <Catalog 
          products={products} 
          onOpenInquiry={handleCatalogEnquireClick} 
        />

        {/* Section 4: Repairs & Services */}
        <Services onAddBooking={handleAddBooking} />

        {/* Section 5: CCTV & Security Solutions */}
        <Cctv />

        {/* Section 6: Why Choose Us / Trust Portfolio */}
        <Trust />

        {/* Section 7: Pricing & Custom Quotes Form */}
        <Pricing 
          onAddInquiry={handleAddInquiry}
          prefilledProduct={prefilledProduct}
          onClearPrefill={() => setPrefilledProduct('')}
        />

        {/* Section 8: FAQ Accordions */}
        <Faq onScrollToSection={handleScrollToSection} />

        {/* Section 9: Security Blogs Resources */}
        <Blog />

        {/* Section 10: Contact support form */}
        <Contact onAddInquiry={handleAddInquiry} />
      </main>

      {/* Footer */}
      <Footer 
        onOpenAdmin={() => setIsAdminOpen(true)} 
        onScrollToSection={handleScrollToSection}
      />

      {/* Floating Chatbot Assistant Widget */}
      <ChatbotWidget />

      {/* Hidden Password-Gated Operator Dashboard (Fullscreen Modal) */}
      {isAdminOpen && (
        <AdminPortal 
          onClose={() => setIsAdminOpen(false)}
          products={products}
          onUpdateProducts={updateProductsAndPersist}
          bookings={bookings}
          onUpdateBookings={updateBookingsAndPersist}
          inquiries={inquiries}
          onUpdateInquiries={updateInquiriesAndPersist}
        />
      )}

    </div>
  );
}
