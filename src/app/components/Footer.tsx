import { Link } from 'react-router';
import { Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 mt-32">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <Link to="/" className="flex flex-col mb-6">
              <span className="text-3xl tracking-tight text-white">
                MODEL LUXE
              </span>
              <span className="text-xs tracking-[0.3em] text-[#C9A84C]">MEDIA</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              A luxury creative media and production company delivering world-class campaigns, content, and talent.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#C9A84C] transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#C9A84C] transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#C9A84C] transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Divisions */}
          <div>
            <h4 className="text-white text-sm tracking-widest mb-6">DIVISIONS</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/42-model-management" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  42 Model Management
                </Link>
              </li>
              <li>
                <Link to="/podcast" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  The Model Way Podcast
                </Link>
              </li>
              <li>
                <Link to="/academy" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  The Model Way Academy
                </Link>
              </li>
              <li>
                <Link to="/production" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  Luxe Productions
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-sm tracking-widest mb-6">COMPANY</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm tracking-widest mb-6">GET IN TOUCH</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:hello@modelluxemedia.com" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  hello@modelluxemedia.com
                </a>
              </li>
              <li>
                <Link to="/contact" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link to="/talent-submission" className="text-white/60 text-sm hover:text-[#C9A84C] transition-colors duration-200">
                  Join Our Roster
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-16 pt-8">
          <p className="text-white/40 text-sm text-center">
            &copy; {new Date().getFullYear()} Model Luxe Media. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
