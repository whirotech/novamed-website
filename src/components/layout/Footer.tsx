import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-teal p-1.5 rounded-lg">
                <Heart className="text-white fill-current" size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none tracking-tight">NOVAMED</span>
                <span className="text-[10px] font-semibold text-teal tracking-[0.2em] uppercase">Istanbul Hospital</span>
              </div>
            </Link>
            <p className="text-neutral-light/70 leading-relaxed">
              Leading the way in medical excellence with advanced technology and a human-centered approach to healthcare in Istanbul.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-b border-white/10 pb-2">Quick Links</h4>
            <ul className="space-y-4">
              {['About Us', 'Our Departments', 'Find a Doctor', 'Medical Services', 'Contact Us', 'Online Appointment'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-neutral-light/70 hover:text-teal flex items-center group transition-colors">
                    <ArrowRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-b border-white/10 pb-2">Departments</h4>
            <ul className="space-y-4">
              {['Cardiology', 'Oncology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Radiology'].map((item) => (
                <li key={item}>
                  <Link to={`/departments`} className="text-neutral-light/70 hover:text-teal transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 border-b border-white/10 pb-2">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin className="text-teal mr-4 shrink-0" size={20} />
                <span className="text-neutral-light/70">
                  Büyükdere Caddesi No. 185, Astoria Tower B, Floor 14, 34394 Şişli / Istanbul
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="text-teal mr-4 shrink-0" size={20} />
                <div className="flex flex-col">
                  <a href="tel:08002668263" className="text-neutral-light/70 hover:text-teal">0800 266 8263</a>
                  <a href="tel:+902124448663" className="text-neutral-light/70 hover:text-teal text-sm">+90 212 444 86 63</a>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="text-teal mr-4 shrink-0" size={20} />
                <a href="mailto:info@novamed-istanbul.online" className="text-neutral-light/70 hover:text-teal">
                  info@novamed-istanbul.online
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-light/40">
          <p>© {currentYear} NovaMed Istanbul Hospital. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-teal">Privacy Policy</a>
            <a href="#" className="hover:text-teal">Terms of Service</a>
            <a href="#" className="hover:text-teal">KVKK Consent</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
