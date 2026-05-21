import { useState, useEffect } from 'react';
import { X, CheckCircle, Mail, MapPin } from 'lucide-react';

export default function WaitlistModal({ isOpen, onClose, prefilledCity }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    city: prefilledCity || 'Toronto',
    role: 'tenant',
    honeypot: ''
  });
  
  useEffect(() => {
    if (prefilledCity && formData.city !== prefilledCity) {
      setTimeout(() => setFormData(prev => ({ ...prev, city: prefilledCity })), 0);
    }
  }, [prefilledCity]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.honeypot !== '') return;
    setStep(2);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-[24px] w-full max-w-md overflow-hidden shadow-xl border border-border relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-ink-lighter hover:text-ink transition-colors bg-sand rounded-full p-2"
        >
          <X size={20} />
        </button>

        {step === 1 ? (
          <div className="p-8">
            <div className="inline-flex items-center gap-2 bg-brand-teal-pale border border-brand-teal/20 text-brand-teal text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse"></span>
              Pre-Launch Invite
            </div>
            
            <h2 className="font-serif text-[32px] font-semibold text-ink leading-tight mb-2 tracking-tight">
              Join the waitlist
            </h2>
            <p className="text-ink-light text-[15px] mb-8">
              Get 48-hour early access to the best rooms before the public launch.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex bg-sand rounded-full p-1 border border-border">
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, role: 'tenant'})}
                  className={`flex-1 py-2.5 rounded-full text-sm font-semibold transition-all ${formData.role === 'tenant' ? 'bg-brand-teal text-white shadow-md' : 'text-ink-light hover:text-ink'}`}
                >
                  I'm looking for a room
                </button>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, role: 'owner'})}
                  className={`flex-1 py-2.5 rounded-full text-sm font-semibold transition-all ${formData.role === 'owner' ? 'bg-brand-teal text-white shadow-md' : 'text-ink-light hover:text-ink'}`}
                >
                  I have a room
                </button>
              </div>

              <div className="hidden">
                <label>Leave this empty</label>
                <input type="text" name="honeypot" value={formData.honeypot} onChange={e => setFormData({...formData, honeypot: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input 
                  required type="text" placeholder="First Name" 
                  className="input-field py-3.5 bg-sand"
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                />
                <input 
                  required type="email" placeholder="Email Address" 
                  className="input-field py-3.5 bg-sand"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <select 
                required
                className="input-field py-3.5 bg-sand cursor-pointer appearance-none"
                value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}
              >
                <option value="" disabled>Select Target City</option>
                <option value="Toronto">Toronto</option>
                <option value="Brampton">Brampton</option>
                <option value="Mississauga">Mississauga</option>
                <option value="Surrey">Surrey</option>
                <option value="London">London</option>
              </select>

              <button type="submit" className="w-full bg-brand-teal text-white font-bold py-4 rounded-xl hover:bg-brand-teal-d hover:-translate-y-0.5 transition-all shadow-[0_8px_28px_rgba(0,155,141,0.35)] mt-4 text-[16px]">
                Secure My Spot
              </button>
            </form>
          </div>
        ) : (
          <div className="p-10 text-center animate-fadeUp">
            <div className="w-20 h-20 rounded-full bg-brand-teal-pale border-4 border-brand-teal flex items-center justify-center mx-auto mb-6 text-brand-teal">
              <CheckCircle size={40} />
            </div>
            <div className="inline-flex items-center gap-1.5 bg-gold/10 border border-gold/20 text-gold text-[12px] font-bold px-4 py-1.5 rounded-full tracking-wide mb-4">
              Early Tenant #5,214
            </div>
            <h2 className="font-serif text-[28px] font-semibold text-ink leading-tight mb-3 tracking-tight">
              You're on the list!
            </h2>
            <p className="text-ink-light text-[15px] mb-8">
              We'll notify you {formData.email} exactly 48 hours before the public launch so you get first pick.
            </p>
            <button onClick={onClose} className="btn-secondary w-full">
              Got it, thanks!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
