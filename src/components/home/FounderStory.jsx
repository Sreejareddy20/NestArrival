import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FounderStory() {
  return (
    <section className="py-24 px-5 bg-sand relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute -top-[20%] -left-[10%] w-[55%] h-[110%] bg-[radial-gradient(ellipse,rgba(0,201,184,0.06)_0%,transparent_65%)] pointer-events-none"></div>
      <div className="absolute -bottom-[20%] -right-[5%] w-[45%] h-[80%] bg-[radial-gradient(ellipse,rgba(232,160,32,0.04)_0%,transparent_65%)] pointer-events-none"></div>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Founder Image & Details */}
        <div className="relative">
          <div className="absolute inset-0 bg-brand-teal translate-x-4 translate-y-4 rounded-[28px] opacity-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" 
            alt="NestArrival Founder" 
            className="w-full h-[500px] object-cover rounded-[28px] relative z-10 shadow-lg"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 border border-border">
            <h4 className="font-bold text-ink">Sarah M.</h4>
            <p className="text-sm text-ink-light">Founder, NestArrival</p>
            <p className="text-xs text-brand-teal font-semibold mt-1">Immigrated 2018</p>
          </div>
        </div>

        {/* Story Text */}
        <div>
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-5 h-0.5 bg-brand-teal rounded-full"></div>
            <span className="text-[12px] font-bold text-brand-teal tracking-[1.5px] uppercase">Our Story</span>
          </div>
          
          <h2 className="font-serif text-[32px] md:text-[46px] font-semibold text-ink leading-[1.1] tracking-[-1px] mb-6">
            "I arrived with two suitcases and <em className="italic text-brand-teal not-italic">nowhere to stay.</em>"
          </h2>
          
          <div className="space-y-4 text-[16px] text-ink-light leading-relaxed mb-8">
            <p>
              When I moved to Canada, I spent my first two weeks bouncing between expensive Airbnbs because no landlord would rent to someone without a local credit score.
            </p>
            <p>
              I almost fell for a scam on Facebook Marketplace, wiring a deposit for a room that didn't exist. It was the most stressful part of immigrating.
            </p>
            <p className="font-medium text-ink">
              That's why we built NestArrival. To give immigrants a safe, verified place to land. No scams. No local credit history required. Just a warm welcome to your new home.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/search" className="btn-primary">
              Find Your Room <ArrowRight size={18} />
            </Link>
            <Link to="/list-property" className="btn-secondary">
              List a Property
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
