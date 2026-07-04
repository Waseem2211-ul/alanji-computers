import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // Computer Accessories
  {
    id: 'prod-1',
    name: 'Logitech G213 Prodigy Gaming Keyboard',
    category: 'Keyboards',
    brand: 'Logitech',
    specs: ['RGB Backlit', 'Spill-Resistant', 'Dedicated Media Keys', 'Mech-Dome Keys'],
    price: 3499,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=500',
    rating: 4.5,
    featured: true,
    stock: 'In Stock'
  },
  {
    id: 'prod-2',
    name: 'Razer DeathAdder Essential Gaming Mouse',
    category: 'Mice',
    brand: 'Razer',
    specs: ['6,400 DPI Optical Sensor', '5 Programmable Buttons', 'Ergonomic Form Factor', 'Green Backlighting'],
    price: 1499,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=500',
    rating: 4.6,
    featured: true,
    stock: 'In Stock'
  },
  {
    id: 'prod-3',
    name: 'LG UltraGear 27-inch IPS Gaming Monitor',
    category: 'Monitors',
    brand: 'LG',
    specs: ['FHD (1920 x 1080)', '144Hz Refresh Rate', '1ms Response Time', 'AMD FreeSync Premium'],
    price: 15499,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=500',
    rating: 4.7,
    featured: true,
    stock: 'In Stock'
  },
  {
    id: 'prod-4',
    name: 'Samsung 980 Pro 1TB NVMe M.2 SSD',
    category: 'Storage Devices',
    brand: 'Samsung',
    specs: ['PCIe Gen 4.0 x4', 'Up to 7000 MB/s Reads', 'Heatsink Compatible', 'V-NAND Tech'],
    price: 8299,
    image: 'https://images.unsplash.com/photo-1597872200919-0127a4b09a78?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    featured: false,
    stock: 'In Stock'
  },
  {
    id: 'prod-5',
    name: 'TP-Link Archer C80 AC1900 Wireless Router',
    category: 'Networking Equipment',
    brand: 'TP-Link',
    specs: ['Dual Band (2.4GHz + 5GHz)', '3x3 MIMO Technology', '4 External Antennas', 'Parental Controls'],
    price: 2999,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=500',
    rating: 4.4,
    featured: false,
    stock: 'In Stock'
  },
  {
    id: 'prod-6',
    name: 'Anker PowerExpand 8-in-1 USB-C Hub',
    category: 'Cables & Adapters',
    brand: 'Anker',
    specs: ['100W Power Delivery', '4K HDMI Port', 'SD & microSD Card Slots', '2x USB-A Data Ports'],
    price: 3999,
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&q=80&w=500',
    rating: 4.3,
    featured: false,
    stock: 'Low Stock'
  },
  {
    id: 'prod-7',
    name: 'Epson EcoTank L3210 All-in-One Inkjet Printer',
    category: 'Printers',
    brand: 'Epson',
    specs: ['Print, Scan, Copy', 'Ultra-low cost printing', 'Up to 4500 pages black', 'High-quality prints'],
    price: 12499,
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=500',
    rating: 4.5,
    featured: false,
    stock: 'In Stock'
  },
  {
    id: 'prod-8',
    name: 'Corsair Vengeance LPX 16GB (1x16GB) DDR4 3200MHz RAM',
    category: 'Components',
    brand: 'Corsair',
    specs: ['Aluminum Heat Spreader', 'Intel XMP 2.0 Support', 'Low Profile Design', 'High performance'],
    price: 3699,
    image: 'https://images.unsplash.com/photo-1541029071515-84cc54f84dc5?auto=format&fit=crop&q=80&w=500',
    rating: 4.8,
    featured: true,
    stock: 'In Stock'
  },

  // CCTV Security Solutions
  {
    id: 'cctv-1',
    name: 'Hikvision 4MP Dome Network Camera',
    category: 'CCTV Dome',
    brand: 'Hikvision',
    specs: ['4 Megapixel Resolution', 'IP67 Weatherproof', 'Exir 2.0 Infrared (30m Night Vision)', 'PoE Powered'],
    price: 4299,
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=500',
    rating: 4.8,
    featured: true,
    stock: 'In Stock'
  },
  {
    id: 'cctv-2',
    name: 'CP PLUS 3MP Full Color Bullet Camera',
    category: 'CCTV Bullet',
    brand: 'CP PLUS',
    specs: ['3 Megapixel HD Resolution', 'Full-Color 24/7 Night Vision', 'Built-in Mic for Audio Recording', 'IP66 Rated Protection'],
    price: 2499,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=500',
    rating: 4.5,
    featured: true,
    stock: 'In Stock'
  },
  {
    id: 'cctv-3',
    name: 'Dahua 4MP PTZ Camera with 25x Optical Zoom',
    category: 'CCTV PTZ',
    brand: 'Dahua',
    specs: ['Pan-Tilt-Zoom Action', '25x Optical Zoom', 'Starlight Tech for Low Light', 'Up to 100m IR Range', 'Auto-Tracking AI'],
    price: 18999,
    image: 'https://images.unsplash.com/photo-1524143180211-17740d002d7b?auto=format&fit=crop&q=80&w=500',
    rating: 4.9,
    featured: true,
    stock: 'In Stock'
  },
  {
    id: 'cctv-4',
    name: 'TP-Link Tapo C210 WiFi Smart Indoor Camera',
    category: 'CCTV Wireless',
    brand: 'TP-Link',
    specs: ['360° Pan & Tilt Coverage', 'Motion Detection & Alerts', 'Two-Way Audio Interaction', 'Smart Assistant Integrated'],
    price: 2399,
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=500',
    rating: 4.6,
    featured: false,
    stock: 'In Stock'
  },
  {
    id: 'cctv-5',
    name: 'Hikvision 8-Channel NVR System with 2TB HDD',
    category: 'CCTV NVR/DVR',
    brand: 'Hikvision',
    specs: ['8 Channels Recording', 'Supports up to 8MP Cameras', 'Pre-installed 2TB Surveillance Hard Drive', 'H.265+ Compression'],
    price: 12999,
    image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=500',
    rating: 4.7,
    featured: true,
    stock: 'Low Stock'
  }
];

export const COMPUTER_SERVICES = [
  {
    id: 'srv-1',
    name: 'Hardware Repair & Component Upgrade',
    description: 'Diagnose and fix physical damages. Upgrade RAM, SSDs, graphics cards, power supplies, or motherboards to accelerate your computer.',
    icon: 'Cpu',
    features: ['Fast 24-48 hour diagnostics', 'Genuine spare parts with warranty', 'Dust clean-up & thermal paste replacement included'],
    priceText: 'Starting from ₹499'
  },
  {
    id: 'srv-2',
    name: 'Annual Maintenance Contracts (AMC)',
    description: 'Hassle-free corporate and residential maintenance contracts. Periodic preventative visits, unlimited service calls, and remote troubleshooting.',
    icon: 'ShieldCheck',
    features: ['Customized plans for offices (10+ PCs)', 'Scheduled hardware check-ups', 'Proactive antivirus updates and network audits'],
    priceText: 'Request Custom Quote'
  },
  {
    id: 'srv-3',
    name: 'Networking & IT Infrastructure Setup',
    description: 'Design and install local networks, server racks, managed switches, access points, and secure routers for seamless connectivity.',
    icon: 'Network',
    features: ['LAN cabling (Cat6/Cat6A)', 'Enterprise Wi-Fi solutions', 'Network segmentation & firewall configuration'],
    priceText: 'Based on Site Survey'
  },
  {
    id: 'srv-4',
    name: 'Advanced Data Recovery Solutions',
    description: 'Retrieve lost or deleted documents, photos, and system files from damaged hard drives, SSDs, corrupted memory cards, and USB flashes.',
    icon: 'DatabaseBackup',
    features: ['No Data - No Charge policy', 'Clean-room recovery for physical drive failures', 'Encrypted file delivery'],
    priceText: 'Starting from ₹1,499'
  },
  {
    id: 'srv-5',
    name: 'OS Installation & Software Tuning',
    description: 'Fresh installation of Windows/Linux OS, driver configuration, malware/virus cleanup, and general PC tuning to restore factory performance.',
    icon: 'Wrench',
    features: ['Licensed operating system support', 'Complete data backup before installation', 'Bloatware and spy-ware removal'],
    priceText: 'Starting from ₹799'
  }
];

export const FAQS = [
  {
    question: 'Where is Alanji Computers And Services located, and do you serve all of India?',
    answer: 'We are based in India, providing dedicated on-site services in our regional city sectors (hardware repairs, CCTV site surveys, and installations) and delivering computer accessories pan-India. For corporate AMCs and large CCTV contracts, we serve multiple tier-1 and tier-2 cities.'
  },
  {
    question: 'What is the warranty coverage on computer accessories and CCTV cameras?',
    answer: 'All products purchased from Alanji Computers and Services carry official manufacturer warranty support (usually 1 to 5 years depending on the brand). Additionally, we provide 1 Year of Service and Installation Warranty for all CCTV setups executed by our certified technicians.'
  },
  {
    question: 'How do CCTV remote viewing and mobile app integration work?',
    answer: 'Our professional IP & Wireless CCTV systems support remote viewing via official mobile applications (like Hik-Connect, DMSS, or CP Plus gCMOB). During installation, our engineer will configure your NVR/DVR with your broadband router, set up a secure cloud account, and guide you through watching your live streams from anywhere in the world.'
  },
  {
    question: 'Do you offer custom assembled PCs for gaming or design studios?',
    answer: 'Yes! We specialize in custom-built PCs tailored specifically for your budget and workflow—whether it is high-end gaming, video editing, 3D architecture, or office administration. Our team will help select components, perform neat cable routing, and burn-test the computer for stability.'
  },
  {
    question: 'What are the charges for on-site computer diagnostics?',
    answer: 'For home or office service visits, we charge a nominal on-site diagnostic fee of ₹299. If you approve the subsequent repair or service quotation, this diagnostic fee is fully waived/integrated into your final bill.'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Rajesh Kumar',
    role: 'Managing Director, Apex Solutions',
    text: 'We engaged Alanji Computers for our complete office IT networking setup and 16-node Hikvision CCTV installation. Absolutely professional team. The cabling is extremely neat, and the post-sales support for remote viewing has been fantastic.',
    rating: 5,
    location: 'Chennai'
  },
  {
    name: 'Priyanka Sharma',
    role: 'Homeowner',
    text: 'I bought 4 wireless Tapo cameras and a gaming monitor from them. Their prices are highly competitive, and the engineer came the next day to mount the cameras exactly where I wanted. Highly recommended for home security!',
    rating: 5,
    location: 'Bangalore'
  },
  {
    name: 'Anirudh Rao',
    role: 'Creative Lead, Pixel Studios',
    text: 'My Mac and gaming workstation suffered an SSD crash. I had months of project files unsaved. Alanji Computers was able to recover 100% of my files and upgraded me to a lightning-fast Samsung 980 Pro. They saved my career!',
    rating: 5,
    location: 'Hyderabad'
  }
];

export const BLOG_POSTS = [
  {
    id: 'blog-1',
    title: '5 Crucial Steps to Secure Your CCTV System from Cyber Intruders',
    excerpt: 'Is your security camera actually secure? Learn the baseline configurations, default password changes, and network separations required to keep your cameras safe from hackers.',
    date: 'June 28, 2026',
    readTime: '5 min read',
    category: 'Security Tips',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'blog-2',
    title: 'HDD vs. SSD: Why Upgrading Storage is the Best Choice in 2026',
    excerpt: 'Is your computer boot-up slowing you down? Check out our complete testing review comparing mechanical drives with NVMe SSDs, detailing how a simple storage upgrade can double your PC life.',
    date: 'May 15, 2026',
    readTime: '4 min read',
    category: 'Buying Guides',
    image: 'https://images.unsplash.com/photo-1597872200919-0127a4b09a78?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'blog-3',
    title: 'IP Cameras vs. Analog HD Cameras: Which Fits Your Business Budget?',
    excerpt: 'Breaking down the key differences between IP Network cameras and traditional coaxial Analog setups. Discover resolution quality, cabling costs, and scalability options.',
    date: 'April 02, 2026',
    readTime: '6 min read',
    category: 'CCTV Solutions',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=500'
  }
];
