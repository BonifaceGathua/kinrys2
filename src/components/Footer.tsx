import React from 'react';
import { Facebook, Instagram, Twitter, ArrowRight, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center text-white font-bold text-xl">K</div>
            <span className="font-bold text-xl tracking-tight">KINRYS</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">
            Leading supplier of gypsum ceiling materials and drywall systems in Kenya. We bring quality and reliability to every project.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/" className="hover:text-brand-red transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-brand-red transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-brand-red transition-colors">Services</Link></li>
            <li><Link to="/products" className="hover:text-brand-red transition-colors">Products</Link></li>
            <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li>Gypsum Material Supply</li>
            <li>Professional Installation</li>
            <li>Custom Interior Decor</li>
            <li>Technical Consultation</li>
            <li>Dry Lining Systems</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-red" />
              <a href="tel:+254795226867" className="hover:text-brand-red transition-colors">+254 795 226 867</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-red" />
              <a href="mailto:kinrysindustriesltd@gmail.com" className="hover:text-brand-red transition-colors">kinrysindustriesltd@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 text-center text-sm text-white/40">
        <p>&copy; {new Date().getFullYear()} KINRYS DECORS AND CREATIONS LIMITED. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
