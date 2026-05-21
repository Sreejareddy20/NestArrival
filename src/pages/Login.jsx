import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function Login() {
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
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-6 text-decoration-none">
            <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center text-white shadow-md">
              <Home size={24} />
            </div>
          </Link>
          <h1 className="font-serif text-[32px] font-bold text-ink">Welcome back</h1>
          <p className="text-ink-light text-[15px] mt-2">Enter your details to access your account.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex p-1.5 bg-sand rounded-2xl border border-border mb-6">
              <button 
                type="button" 
                onClick={() => setRole('tenant')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${role === 'tenant' ? 'bg-white shadow-sm text-ink' : 'text-ink-light hover:text-ink hover:bg-white/50'}`}
              >
                ✈️ Log in as Tenant
              </button>
              <button 
                type="button" 
                onClick={() => setRole('owner')}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${role === 'owner' ? 'bg-white shadow-sm text-ink' : 'text-ink-light hover:text-ink hover:bg-white/50'}`}
              >
                🏠 Log in as Owner
              </button>
            </div>
            <div>
              <label className="block text-sm font-bold text-ink mb-2">Email address</label>
              <input type="email" required className="input-field bg-sand" placeholder="you@example.com" />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-ink">Password</label>
                <Link to="/forgot-password" className="text-sm font-bold text-brand-teal hover:underline">Forgot password?</Link>
              </div>
              <input type="password" required className="input-field bg-sand" placeholder="••••••••" />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm font-medium text-ink-light">
            Don't have an account? <Link to="/signup" className="text-brand-teal font-bold hover:underline">Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
