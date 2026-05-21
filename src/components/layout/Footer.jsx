import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-sand border-t border-border py-12 px-5">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2.5 text-decoration-none mb-4">
            <div className="w-9 h-9 bg-brand-teal rounded-[10px] flex items-center justify-center text-white">
              <Home size={20} />
            </div>
            <span className="font-serif text-[20px] font-bold text-ink tracking-tight">
              <span className="text-brand-teal">Nest</span>Arrival
            </span>
          </Link>
          <p className="text-ink-lighter text-sm max-w-sm mb-6">
            For immigrants. By immigrants. Find your verified room before you land. Safe, secure, and scam-free.
          </p>
          <p className="text-xs text-ink-lighter">
            &copy; {new Date().getFullYear()} NestArrival. All rights reserved.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-ink mb-4">Platform</h4>
          <ul className="space-y-3">
            <li><Link to="/search" className="text-sm text-ink-light hover:text-brand-teal transition-colors">Browse Rooms</Link></li>
            <li><Link to="/list-property" className="text-sm text-ink-light hover:text-brand-teal transition-colors">List Your Property</Link></li>
            <li><Link to="/login" className="text-sm text-ink-light hover:text-brand-teal transition-colors">Owner Dashboard</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-ink mb-4">Legal</h4>
          <ul className="space-y-3">
            <li><Link to="/terms" className="text-sm text-ink-light hover:text-brand-teal transition-colors">Terms of Service</Link></li>
            <li><Link to="/privacy" className="text-sm text-ink-light hover:text-brand-teal transition-colors">Privacy Policy</Link></li>
            <li><Link to="/contact" className="text-sm text-ink-light hover:text-brand-teal transition-colors">Contact Us</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
