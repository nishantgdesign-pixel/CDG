import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import Button from './ui/Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Locations', path: '/locations' },
    { name: 'New Patients', path: '/new-patients' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 z-50">
            <div className="bg-brand-600 text-white p-2 rounded-lg">
              <span className="font-serif font-bold text-xl md:text-2xl">CDG</span>
            </div>
            <div className={`hidden md:block leading-tight ${isScrolled ? 'text-slate-800' : 'text-slate-800'}`}>
              <h1 className="font-serif font-bold text-lg tracking-wide text-brand-900">California</h1>
              <span className="text-sm font-light tracking-wider uppercase text-slate-600">Dental Group</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors uppercase tracking-wide"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:1-800-555-0199" className="flex items-center gap-2 text-brand-700 font-medium hover:text-brand-900">
              <Phone size={18} />
              <span>(800) 555-0199</span>
            </a>
            <Button variant="primary" size="sm" className="gap-2">
              <Calendar size={16} />
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-slate-700 p-2 z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-40 transform transition-transform duration-300 lg:hidden flex flex-col pt-24 px-6 gap-6 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="text-2xl font-serif font-medium text-slate-800 border-b border-slate-100 pb-4"
          >
            {link.name}
          </Link>
        ))}
        <div className="mt-4 flex flex-col gap-4">
          <Button fullWidth className="justify-center gap-2">
            <Calendar size={20} />
            Book Appointment
          </Button>
          <Button variant="outline" fullWidth className="justify-center gap-2">
             <Phone size={20} />
             Call (800) 555-0199
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;