import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section className="py-24 px-5 bg-white">
      <div className="max-w-[1280px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-5 h-0.5 bg-brand-teal rounded-full"></div>
          <span className="text-[12px] font-bold text-brand-teal tracking-[1.5px] uppercase">Simple Process</span>
        </div>
        
        <h2 className="font-serif text-[32px] md:text-[46px] font-semibold text-ink leading-[1.1] tracking-[-1px] mb-16">
          How NestArrival works
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1.5px] bg-gradient-to-r from-transparent via-border-dark to-transparent z-0"></div>
          
          {/* Step 1 */}
          <div className="relative z-10 text-center">
            <div className="w-24 h-24 mx-auto bg-white rounded-2xl border-2 border-border shadow-md flex items-center justify-center mb-6 relative group hover:border-brand-teal transition-all">
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="font-sans text-[20px] font-bold text-ink mb-3">Find Your Room</h3>
            <p className="text-[15px] text-ink-light leading-relaxed">
              Browse 100% verified rooms across top cities. Filter by price, amenities, and transit score.
            </p>
          </div>
          
          {/* Step 2 */}
          <div className="relative z-10 text-center">
            <div className="w-24 h-24 mx-auto bg-white rounded-2xl border-2 border-border shadow-md flex items-center justify-center mb-6 relative group hover:border-brand-teal transition-all">
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
              <span className="text-4xl">🤝</span>
            </div>
            <h3 className="font-sans text-[20px] font-bold text-ink mb-3">Connect Securely</h3>
            <p className="text-[15px] text-ink-light leading-relaxed">
              Chat with verified owners. Use our Fast Track feature to stand out from other applicants.
            </p>
          </div>
          
          {/* Step 3 */}
          <div className="relative z-10 text-center">
            <div className="w-24 h-24 mx-auto bg-white rounded-2xl border-2 border-border shadow-md flex items-center justify-center mb-6 relative group hover:border-brand-teal transition-all">
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-brand-teal text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
              <span className="text-4xl">🏡</span>
            </div>
            <h3 className="font-sans text-[20px] font-bold text-ink mb-3">Move In Safely</h3>
            <p className="text-[15px] text-ink-light leading-relaxed">
              Sign a digital agreement and move in on day one. Your rent is protected until you get the keys.
            </p>
          </div>
        </div>
        
        <div className="mt-16 flex justify-center gap-4">
          <Link to="/search" className="btn-primary">
            Browse Rooms <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
