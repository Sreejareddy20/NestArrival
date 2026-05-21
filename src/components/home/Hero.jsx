import { useState } from 'react';
import WaitlistModal from './WaitlistModal';

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState('');

  const openWaitlist = (city = '') => {
    setSelectedCity(city);
    setModalOpen(true);
  };

  return (
    <>
      <section className="min-h-[85vh] relative overflow-hidden flex flex-col md:flex-row bg-white">
        {/* Left Side Content */}
        <div className="flex-1 px-5 pt-20 pb-16 md:py-24 flex flex-col justify-center relative z-10 max-w-[1280px] w-full mx-auto">
          <div className="md:w-3/5 md:pr-10">
            <div className="inline-flex items-center gap-2 mb-6 animate-fadeUp">
              <div className="w-7 h-0.5 bg-gold rounded-full"></div>
              <span className="text-[13px] font-bold text-gold tracking-widest uppercase">For immigrants. By immigrants.</span>
            </div>
            
            <h1 className="font-serif text-[40px] md:text-[60px] font-semibold text-ink leading-[1.08] tracking-[-1.5px] mb-6 animate-fadeUp" style={{ animationDelay: '0.06s' }}>
              Find your verified room <em className="italic text-brand-teal not-italic">before</em> you land.
            </h1>
            
            <p className="text-[16px] md:text-[19px] text-ink-light leading-[1.72] max-w-[480px] mb-8 font-normal animate-fadeUp" style={{ animationDelay: '0.12s' }}>
              Skip the scams and temporary Airbnbs. Book a safe, verified room from your home country. Move in the day you arrive.
            </p>
            
            {/* Action Area */}
            <div className="bg-white border-[1.5px] border-border-dark rounded-2xl p-2 md:p-3 flex items-center shadow-DEFAULT hover:border-brand-teal focus-within:border-brand-teal focus-within:ring-4 focus-within:ring-brand-teal/10 transition-all mb-4 animate-fadeUp" style={{ animationDelay: '0.2s' }}>
              <input 
                type="text" 
                placeholder="Where are you moving to?" 
                className="flex-1 border-none outline-none text-[15px] px-3 bg-transparent text-ink placeholder:text-ink-lighter"
              />
              <button onClick={() => openWaitlist()} className="bg-brand-teal text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-teal-d transition-all whitespace-nowrap">
                Notify Me
              </button>
            </div>
            
            {/* Quick Cities */}
            <div className="flex flex-wrap gap-2 mb-8 animate-fadeUp" style={{ animationDelay: '0.25s' }}>
              {['Brampton', 'Toronto', 'Surrey', 'Mississauga'].map((city) => (
                <button 
                  key={city}
                  onClick={() => openWaitlist(city)}
                  className="text-[12px] font-semibold text-ink-light bg-sand border border-border px-3.5 py-1.5 rounded-full hover:border-brand-teal hover:text-brand-teal hover:bg-brand-teal-pale transition-all"
                >
                  {city}
                </button>
              ))}
            </div>
            
            {/* Trust Pills */}
            <div className="flex flex-wrap gap-4 mt-6 animate-fadeUp" style={{ animationDelay: '0.3s' }}>
              <span className="flex items-center gap-1.5 text-[13px] text-ink-lighter font-medium">
                <span className="text-success font-black">✓</span> Verified Owners
              </span>
              <span className="flex items-center gap-1.5 text-[13px] text-ink-lighter font-medium">
                <span className="text-success font-black">✓</span> Escrow Protection
              </span>
              <span className="flex items-center gap-1.5 text-[13px] text-ink-lighter font-medium">
                <span className="text-success font-black">✓</span> Instant Booking
              </span>
            </div>
          </div>
        </div>

        {/* Right Side Visual Collage */}
        <div className="flex-1 relative hidden md:block bg-gradient-to-br from-brand-teal-pale via-brand-teal-pale to-brand-teal-pale2 h-[85vh]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[480px] rounded-3xl overflow-hidden shadow-xl animate-fadeUp" style={{ animationDelay: '0.3s' }}>
            <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80" alt="Beautiful apartment interior" className="w-full h-full object-cover" />
          </div>
          
          <div className="absolute bottom-[22%] left-[4%] bg-white rounded-2xl p-4 shadow-lg flex items-center gap-3 border border-border animate-fadeUp" style={{ animation: 'float 5s ease-in-out infinite', animationDelay: '0.5s' }}>
            <div className="w-10 h-10 bg-[#D1FAE5] rounded-xl flex items-center justify-center text-[18px]">🛡️</div>
            <div>
              <div className="text-[11px] font-semibold text-ink-lighter mb-0.5">Verified Property</div>
              <div className="text-[15px] font-bold text-ink">100% Safe</div>
            </div>
          </div>
          
          <div className="absolute top-[20%] right-[4%] bg-white rounded-2xl p-4 shadow-lg flex items-center gap-3 border border-border animate-fadeUp" style={{ animation: 'float 5s ease-in-out infinite', animationDelay: '1.2s' }}>
            <div className="w-10 h-10 bg-[#FEF3C7] rounded-xl flex items-center justify-center text-[18px]">⏳</div>
            <div>
              <div className="text-[11px] font-semibold text-ink-lighter mb-0.5">Public Launch</div>
              <div className="text-[15px] font-bold text-ink" id="live-timer">30 Days</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-ink py-8 px-5">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 gap-6 md:gap-0">
          <div className="text-center px-5">
            <div className="font-serif text-[36px] font-semibold text-white tracking-[-1.5px] leading-none mb-2">5,200<span className="text-brand-teal-l">+</span></div>
            <div className="text-[13px] text-white/50 font-normal">Tenants on Waitlist</div>
          </div>
          <div className="text-center px-5 pt-6 md:pt-0">
            <div className="font-serif text-[36px] font-semibold text-white tracking-[-1.5px] leading-none mb-2">100<span className="text-brand-teal-l">%</span></div>
            <div className="text-[13px] text-white/50 font-normal">Verified Listings Only</div>
          </div>
          <div className="text-center px-5 pt-6 md:pt-0">
            <div className="font-serif text-[36px] font-semibold text-white tracking-[-1.5px] leading-none mb-2">24<span className="text-brand-teal-l">hr</span></div>
            <div className="text-[13px] text-white/50 font-normal">Support for Immigrants</div>
          </div>
        </div>
      </div>

      <WaitlistModal isOpen={modalOpen} onClose={() => setModalOpen(false)} prefilledCity={selectedCity} />
    </>
  );
}
