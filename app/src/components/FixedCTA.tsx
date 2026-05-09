import { Link } from 'react-router';
import { Phone } from 'lucide-react';

export default function FixedCTA() {
  return (
    <div className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-3">
      <a
        href="tel:02080903070"
        className="flex items-center gap-2 px-4 py-2.5 bg-white/80 backdrop-blur-sm rounded-full shadow-soft text-sm font-medium text-espresso hover:bg-white transition-all"
      >
        <Phone size={14} />
        0208 090 3070
      </a>
      <Link
        to="/contact"
        className="btn-pill-red text-sm py-2.5 px-5 shadow-elevated"
      >
        Book a visit
      </Link>
    </div>
  );
}
