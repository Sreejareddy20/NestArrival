import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState('tenant');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate(`/dashboard?role=${role}`);
    }, 1500);
  };

  return (
    <div className="flex-grow flex items-center justify-center py-12 px-5 bg-sand relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-96 bg-brand-teal-pale/50 -translate-y-1/2 blur-3xl rounded-full"></div>
      <div className="w-full max-w-[500px] relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-6 transition-transform hover:scale-105">
            <div className="w-12 h-12 bg-brand-teal rounded-2xl flex items-center justify-center text-white shadow-[0_8px_24px_rgba(0,155,141,0.4)]">
              <Home size={28} />
            </div>
          </Link>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-2">Create an account</h1>
          <p className="text-ink-light font-medium">Join NestArrival and secure your room.</p>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-[32px] border border-border shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex p-1.5 bg-sand rounded-2xl border border-border mb-6">
              <button 
                type="button" 
                onClick={() => setRole('tenant')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${role === 'tenant' ? 'bg-white shadow-sm text-ink' : 'text-ink-light hover:text-ink hover:bg-white/50'}`}
              >
                ✈️ I'm a Tenant
              </button>
              <button 
                type="button" 
                onClick={() => setRole('owner')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${role === 'owner' ? 'bg-white shadow-sm text-ink' : 'text-ink-light hover:text-ink hover:bg-white/50'}`}
              >
                🏠 I'm an Owner
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">First Name</label>
                <input type="text" required className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3" placeholder="John" />
              </div>
              <div>
                <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Last Name</label>
                <input type="text" required className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3" placeholder="Doe" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Email Address</label>
              <input type="email" required className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3" placeholder="you@example.com" />
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">WhatsApp Number</label>
              <input type="tel" className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3" placeholder="+1 416 555 0000 (with country code)" />
            </div>
            
            {/* Conditional Fields */}
            {role === 'tenant' && (
              <div className="grid grid-cols-2 gap-4 animate-fadeUp">
                <div>
                  <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Moving From</label>
                  <select className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3 text-sm">
                    <option value="">Select country</option>
                    <option>India</option><option>Philippines</option><option>Nigeria</option>
                    <option>Pakistan</option><option>UK</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Destination City</label>
                  <input type="text" className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3 text-sm" placeholder="e.g. Brampton" />
                </div>
              </div>
            )}

            {role === 'owner' && (
              <div className="grid grid-cols-2 gap-4 animate-fadeUp">
                <div>
                  <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Property City</label>
                  <input type="text" className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3 text-sm" placeholder="e.g. Toronto" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Space Type</label>
                  <select className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3 text-sm">
                    <option value="">Select type</option>
                    <option>Private room</option>
                    <option>Basement suite</option>
                    <option>Shared room</option>
                    <option>Full apartment</option>
                  </select>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Password</label>
              <input type="password" required className="input-field bg-sand border-transparent focus:bg-white focus:border-brand-teal/50 py-3" placeholder="••••••••" />
              <p className="text-[11px] text-ink-lighter mt-1.5 ml-1">Must be at least 8 characters long.</p>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-4 mt-6 text-lg shadow-brand-teal/30 shadow-lg">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium text-ink-light">
            Already have an account? <Link to="/login" className="text-brand-teal font-bold hover:underline">Log in</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
