import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
               <div className="bg-white text-brand-900 p-1.5 rounded-md">
                 <span className="font-serif font-bold text-lg">CDG</span>
               </div>
               <span className="font-serif font-bold text-xl tracking-wide">California Dental Group</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Providing premium dental care across California for over 20 years. We combine cutting-edge technology with a gentle, patient-first approach.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="bg-slate-800 p-2 rounded-full text-slate-400 hover:text-brand-300 hover:bg-slate-700 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Our Team', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Locations', path: '/locations' },
                { name: 'New Patients', path: '/new-patients' },
                { name: 'Book Appointment', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-slate-400 hover:text-brand-300 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                'Cosmetic Dentistry',
                'Dental Implants',
                'Orthodontics',
                'Teeth Whitening',
                'Emergency Care',
                'Sedation Dentistry'
              ].map((item) => (
                <li key={item}>
                  <Link to="/services" className="text-slate-400 hover:text-brand-300 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-400">
                <Phone className="text-brand-400 shrink-0" size={20} />
                <span>1-800-555-0199</span>
              </li>
              <li className="flex gap-3 text-slate-400">
                <MapPin className="text-brand-400 shrink-0" size={20} />
                <span>7 Locations across Los Angeles & San Bernardino Counties</span>
              </li>
              <li className="flex gap-3 text-slate-400">
                <Mail className="text-brand-400 shrink-0" size={20} />
                <span>care@cadentalgroup.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} California Dental Group. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Accessibility</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;