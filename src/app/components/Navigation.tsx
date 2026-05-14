import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: '42 Model Management', path: '/42-model-management' },
    { name: 'Podcast', path: '/podcast' },
    { name: 'Academy', path: '/academy' },
    { name: 'Production', path: '/production' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0A0A0A] border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex flex-col">
              <span className="text-2xl lg:text-3xl tracking-tight text-white">
                MODEL LUXE
              </span>
              <span className="text-xs tracking-[0.3em] text-[#C9A84C]">MEDIA</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide transition-colors duration-200 hover:text-[#C9A84C] ${
                  location.pathname === link.path ? 'text-[#C9A84C]' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/talent-submission"
              className="px-6 py-2.5 border border-[#C9A84C] text-[#C9A84C] text-sm tracking-wide transition-all duration-200 hover:bg-[#C9A84C] hover:text-[#0A0A0A]"
            >
              JOIN US
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-t border-white/10">
          <div className="px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block text-base transition-colors duration-200 ${
                  location.pathname === link.path ? 'text-[#C9A84C]' : 'text-white/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/talent-submission"
              className="block w-full text-center px-6 py-3 border border-[#C9A84C] text-[#C9A84C] text-sm tracking-wide transition-all duration-200 hover:bg-[#C9A84C] hover:text-[#0A0A0A]"
            >
              JOIN US
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
