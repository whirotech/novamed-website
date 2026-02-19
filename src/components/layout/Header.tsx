import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, ChevronRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { useMobileMenu } from '../../hooks/useMobileMenu';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Departments', path: '/departments' },
  { name: 'Doctors', path: '/doctors' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isOpen, toggle, close } = useMobileMenu();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    close();
  }, [location.pathname]);

  return (
    <header className="fixed w-full z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className={cn(
        "bg-navy text-white py-2 transition-all duration-300",
        isScrolled ? "h-0 py-0 overflow-hidden opacity-0" : "h-auto opacity-100"
      )}>
        <div className="container-custom flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="tel:+16824623774" className="flex items-center hover:text-teal transition-colors">
              <Phone size={14} className="mr-2" />
              <span>+1 682-462-3774</span>
            </a>
            <a href="mailto:info@novamed-istanbul.online" className="hidden sm:flex items-center hover:text-teal transition-colors">
              <Mail size={14} className="mr-2" />
              <span>info@novamed-istanbul.online</span>
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline text-neutral-light/70 italic">Advanced Care. Human Touch.</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={cn(
        "transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md py-3 shadow-glass border-neutral/20" 
          : "bg-white py-5 border-transparent"
      )}>
        <div className="container-custom flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-teal p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <Heart className="text-white fill-current" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-navy leading-none tracking-tight">NOVAMED</span>
              <span className="text-[10px] font-semibold text-teal tracking-[0.2em] uppercase">Istanbul Hospital</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-teal",
                  location.pathname === link.path ? "text-teal" : "text-navy"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-primary py-2.5 px-6 text-sm">
              Book Appointment
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={toggle}
            className="lg:hidden p-2 text-navy hover:text-teal transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] lg:hidden flex flex-col"
          >
            <div className="p-6 flex justify-between items-center border-b">
              <Link to="/" onClick={close} className="flex items-center space-x-2">
                <div className="bg-teal p-1.5 rounded-lg">
                  <Heart className="text-white fill-current" size={24} />
                </div>
                <span className="text-xl font-bold text-navy">NOVAMED</span>
              </Link>
              <button onClick={close} className="p-2 text-navy">
                <X size={28} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={close}
                  className={cn(
                    "flex justify-between items-center text-2xl font-serif font-semibold",
                    location.pathname === link.path ? "text-teal" : "text-navy"
                  )}
                >
                  {link.name}
                  <ChevronRight size={20} className="text-teal" />
                </Link>
              ))}
            </div>
            <div className="p-6 border-t bg-neutral-light">
              <Link 
                to="/contact" 
                onClick={close}
                className="btn-primary w-full text-center block"
              >
                Book Appointment
              </Link>
              <div className="mt-6 flex justify-center space-x-6 text-navy/60">
                <Phone size={20} />
                <Mail size={20} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
