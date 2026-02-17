
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Menu, X, Facebook, Twitter, Instagram, Youtube, ChevronDown, Rss, ExternalLink } from 'lucide-react';

import HomePage from './pages/HomePage';
import BooksPage from './pages/BooksPage';
import BookDetailsPage from './pages/BookDetailsPage';
import BlogPage from './pages/BlogPage';
import BlogPostDetailsPage from './pages/BlogPostDetailsPage';
import ContactPage from './pages/ContactPage';
import DashboardPage from './pages/DashboardPage';
import BiographyPage from './pages/BiographyPage';

const Logo: React.FC<{ className?: string }> = ({ className = "h-12" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative h-full aspect-square group">
      <svg viewBox="0 0 100 100" className="h-full w-auto drop-shadow-[0_0_12px_rgba(231,197,71,0.4)]" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E7C547" />
            <stop offset="50%" stopColor="#FDCB01" />
            <stop offset="100%" stopColor="#C29D26" />
          </linearGradient>
          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* The "Nano Banana" Curve / Stylized Pen Nib */}
        <path 
          d="M50 5 C30 25 20 45 20 70 C20 85 35 95 50 95 C65 95 80 85 80 70 C80 45 70 25 50 5 Z" 
          fill="url(#logoGrad)" 
          className="transition-all duration-700 group-hover:opacity-80"
        />
        
        {/* Inner Digital Logic Lines */}
        <path d="M50 35 L50 75" stroke="#1A232E" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 6" className="animate-pulse" />
        <path d="M35 55 H65" stroke="#1A232E" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        
        {/* Core Node */}
        <circle cx="50" cy="50" r="8" fill="#1A232E" filter="url(#neonGlow)" />
        <circle cx="50" cy="50" r="3" fill="#E7C547" />
        
        {/* Tech Accents */}
        <rect x="48" y="10" width="4" height="15" rx="2" fill="#1A232E" />
      </svg>
      {/* Dynamic Rotation Ring */}
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-gold/30 group-hover:rotate-180 transition-transform duration-1000"></div>
    </div>
    <div className="flex flex-col leading-none text-right">
      <span className="text-brand-gold font-reem text-2xl font-bold tracking-tight">علي الأنصاري</span>
      <div className="flex items-center gap-2 mt-1">
        <div className="h-[2px] w-4 bg-brand-gold/40"></div>
        <span className="text-white/40 text-[8px] tracking-[0.4em] uppercase font-bold whitespace-nowrap">للثقافة والتكنولوجيا</span>
      </div>
    </div>
  </div>
);

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'السيرة', path: '/biography' },
    { name: 'الكتب', path: '/books' },
    { name: 'الأخبار', path: '/blog' },
    { name: 'تواصل', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center ${
      scrolled ? 'bg-brand-navy/95 backdrop-blur-xl shadow-2xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        <Link to="/" className="flex items-center transform hover:scale-105 transition-transform">
          <Logo />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-reverse space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[10px] font-bold uppercase tracking-[0.25em] transition-all relative group py-2 ${
                location.pathname === link.path ? 'text-brand-gold' : 'text-white/60 hover:text-brand-gold'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 right-0 h-0.5 bg-brand-gold transition-all duration-500 ${
                location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          ))}
        </div>

        <button className="text-white md:hidden p-3 bg-white/5 rounded-2xl hover:bg-brand-gold hover:text-brand-navy transition-all" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 bg-brand-navy z-[60] transition-all duration-700 ease-in-out md:hidden ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-12 relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
            <button className="absolute top-10 left-10 text-white p-3 bg-white/5 rounded-full" onClick={() => setIsOpen(false)}>
              <X size={32} />
            </button>
            <div className="scale-150 mb-8">
               <Logo />
            </div>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-4xl font-reem font-bold uppercase tracking-widest transition-colors ${
                   location.pathname === link.path ? 'text-brand-gold' : 'text-white hover:text-brand-gold'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex gap-6 pt-10">
               {[Facebook, Twitter, Instagram].map((Icon, i) => (
                 <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-brand-gold hover:border-brand-gold transition-all">
                    <Icon size={20} />
                 </a>
               ))}
            </div>
        </div>
      </div>
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-5 pointer-events-none"></div>
      <div className="bg-[#101820] py-20 border-b border-white/5 relative z-10">
        <div className="container text-center space-y-12">
          <div className="flex flex-col items-center">
             <Logo className="h-16 mb-4" />
          </div>
          
          <div className="flex flex-col items-center gap-8">
            <h4 className="text-[11px] uppercase tracking-[0.5em] font-bold text-white/30">اشترك في النشرة البريدية الثقافية</h4>
            <div className="flex w-full max-w-md bg-white/5 rounded-full p-2 border border-white/10">
               <input type="email" placeholder="بريدك الإلكتروني" className="bg-transparent flex-grow px-6 text-sm outline-none text-right" />
               <button className="bg-brand-gold text-brand-navy px-8 py-3 rounded-full font-bold text-xs hover:bg-white transition-all shadow-premium">اشترك</button>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 mt-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 rounded-full bg-white/5 text-white border border-white/10 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all shadow-premium">
                  <Icon size={22} />
                </a>
              ))}
              <a 
                href="https://ansarifortech.blogspot.com/feeds/posts/default" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full bg-brand-gold/10 text-brand-gold border border-brand-gold/30 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all shadow-premium"
                title="RSS Feed"
              >
                <Rss size={22} />
              </a>
            </div>
          </div>

          <div className="pt-8">
            <a 
              href="https://ansarifortech.blogspot.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 text-[12px] font-bold text-brand-gold uppercase tracking-[0.4em] hover:text-white transition-all border border-brand-gold/40 px-10 py-5 rounded-full bg-brand-gold/5 backdrop-blur-sm"
            >
              <ExternalLink size={18} />
              المدونة التقنية | الأنصاري فور تك
            </a>
          </div>
        </div>
      </div>

      <div className="bg-black py-16 px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="pt-4 text-[11px] text-white/20 uppercase tracking-[0.6em] font-bold">
            © 2024 ALI AL-ANSARI | CULTURE & TECHNOLOGY ENHANCED BY NANO BANANA
          </div>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-brand-light overflow-x-hidden">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/biography" element={<BiographyPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/book/:id" element={<BookDetailsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogPostDetailsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
