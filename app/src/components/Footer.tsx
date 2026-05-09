import { Link } from 'react-router';
import { Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = [
  { label: 'Surfaces', href: '/catalog' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Samples', href: '/catalog' },
  { label: 'Book', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-near-black text-cream py-16 md:py-20">
      <div className="px-6 md:px-[6vw]">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-display text-3xl font-bold text-cream">
              SkyRise
            </Link>
            <p className="mt-4 text-warm-gray text-sm leading-relaxed max-w-xs">
              Premium flooring solutions for modern living. Built to walk on, designed to last.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="tel:02080903070"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-red transition-colors"
                aria-label="Call us"
              >
                <Phone size={16} />
              </a>
              <a
                href="mailto:skyrise.construction@hotmail.com"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-red transition-colors"
                aria-label="Email us"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-warm-gray hover:text-cream transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Surfaces */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Surfaces</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/catalog?type=hardwood" className="text-warm-gray hover:text-cream transition-colors text-sm">
                  Hardwood
                </Link>
              </li>
              <li>
                <Link to="/catalog?type=laminate" className="text-warm-gray hover:text-cream transition-colors text-sm">
                  Laminate
                </Link>
              </li>
              <li>
                <Link to="/catalog?type=vinyl" className="text-warm-gray hover:text-cream transition-colors text-sm">
                  LVT / Vinyl
                </Link>
              </li>
              <li>
                <Link to="/catalog?type=tile" className="text-warm-gray hover:text-cream transition-colors text-sm">
                  Tile
                </Link>
              </li>
              <li>
                <Link to="/catalog?type=carpet" className="text-warm-gray hover:text-cream transition-colors text-sm">
                  Carpet
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Get in Touch</h4>
            <div className="space-y-4">
              <a
                href="tel:02080903070"
                className="flex items-center gap-3 text-warm-gray hover:text-cream transition-colors text-sm"
              >
                <Phone size={16} className="flex-shrink-0" />
                0208 090 3070
              </a>
              <a
                href="mailto:skyrise.construction@hotmail.com"
                className="flex items-center gap-3 text-warm-gray hover:text-cream transition-colors text-sm"
              >
                <Mail size={16} className="flex-shrink-0" />
                skyrise.construction@hotmail.com
              </a>
              <div className="flex items-start gap-3 text-warm-gray text-sm">
                <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                <span>3 Library Parade, Crovan Park Road, London, NW10 8SG</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-warm-gray text-xs">
            © 2026 SkyRise Flooring. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-warm-gray text-xs hover:text-cream cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="text-warm-gray text-xs hover:text-cream cursor-pointer transition-colors">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
