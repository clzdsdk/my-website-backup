import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '首页', href: '#' },
    { name: '关于我们', href: '#about' },
    { name: '产品中心', href: '#products' },
    { name: '解决方案', href: '#solutions' },
    { name: '联系我们', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-blue shadow-lg py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <div className="flex items-center space-x-2">
          {/* Logo Placeholder - Representing the company logo */}
          <div className="w-10 h-10 bg-brand-red rounded flex items-center justify-center text-white font-bold font-display text-xl">
            S
          </div>
          <div className={`font-display font-bold text-2xl tracking-wide uppercase ${scrolled ? 'text-white' : 'text-white'}`}>
            SHX <span className="text-brand-red">Refractory</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white hover:text-brand-red transition-colors text-sm font-semibold uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <button className="flex items-center gap-2 bg-brand-red text-white px-5 py-2 rounded-full hover:bg-red-700 transition-colors text-sm font-bold">
            <Phone size={16} />
            咨询报价
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-brand-blue absolute w-full shadow-xl border-t border-blue-800">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white text-lg font-medium hover:text-brand-red"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-blue-800">
              <button className="w-full bg-brand-red text-white py-3 rounded hover:bg-red-700 font-bold">
                立即咨询
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;