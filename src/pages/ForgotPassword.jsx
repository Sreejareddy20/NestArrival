import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Key, CheckCircle, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(prev => prev + 1);
    }, 1500);
  };

  return (
    <div className="flex-grow flex items-center justify-center py-12 px-5 bg-sand relative overflow-hidden">
      <div className="w-full max-w-md relative z-10">
        
        <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
          {step === 1 && (
            <div className="animate-fadeIn">
              <Link to="/login" className="inline-flex items-center text-ink-light hover:text-ink font-bold text-sm mb-6 transition-colors">
                <ArrowLeft size={16} className="mr-2" /> Back to log in
              </Link>
              <div className="w-14 h-14 bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center mb-6">
                <Mail size={28} />
              </div>
              <h2 className="font-serif text-[28px] font-bold text-ink mb-2">Forgot password?</h2>
              <p className="text-ink-light text-sm mb-8">No worries, we'll send you reset instructions.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-ink mb-2">Email address</label>
                  <input type="email" required className="input-field bg-sand" placeholder="Enter your email" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? 'Sending...' : 'Reset Password'}
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fadeIn text-center">
              <div className="w-14 h-14 bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Key size={28} />
              </div>
              <h2 className="font-serif text-[28px] font-bold text-ink mb-2">Check your email</h2>
              <p className="text-ink-light text-sm mb-8">We sent a password reset link to your email.</p>
              
              <div className="space-y-4">
                <input type="text" placeholder="Enter 6-digit OTP" className="input-field text-center font-bold tracking-widest text-lg bg-sand" />
                <button onClick={handleSubmit} disabled={loading} className="btn-primary w-full">
                  {loading ? 'Verifying...' : 'Verify Code'}
                </button>
              </div>
              
              <div className="mt-8 text-sm">
                <span className="text-ink-light font-medium">Didn't receive the email? </span>
                <button className="text-brand-teal font-bold hover:underline">Click to resend</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-fadeIn">
              <div className="w-14 h-14 bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center mb-6">
                <Key size={28} />
              </div>
              <h2 className="font-serif text-[28px] font-bold text-ink mb-2">Set new password</h2>
              <p className="text-ink-light text-sm mb-8">Your new password must be different to previously used passwords.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-ink mb-2">New Password</label>
                  <input type="password" required className="input-field bg-sand" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-ink mb-2">Confirm Password</label>
                  <input type="password" required className="input-field bg-sand" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
                  {loading ? 'Resetting...' : 'Reset Password'}
                </button>
              </form>
            </div>
          )}

          {step === 4 && (
            <div className="animate-fadeIn text-center">
              <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-sm">
                <CheckCircle size={32} />
              </div>
              <h2 className="font-serif text-[28px] font-bold text-ink mb-2">Password reset</h2>
              <p className="text-ink-light text-sm mb-8">Your password has been successfully reset. Click below to log in magically.</p>

              <Link to="/login" className="btn-primary w-full">
                Continue to log in
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
