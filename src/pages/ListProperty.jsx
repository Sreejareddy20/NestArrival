import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Home, User, FileText, Camera, DollarSign, ArrowRight, ArrowLeft, Loader2, Zap } from 'lucide-react';

export default function ListProperty() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const [formData, setFormData] = useState({
    type: 'Private room',
    city: 'Brampton',
    price: '',
    description: '',
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handlePublish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowPremiumModal(true);
    }, 1500);
  };

  const skipPremium = () => {
    navigate('/dashboard?role=owner');
  };

  const upgradePremium = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Payment successful! Your listing is now Premium.');
      navigate('/dashboard?role=owner');
    }, 1500);
  };

  return (
    <div className="flex-grow bg-sand py-12 px-5">
      <div className="max-w-3xl mx-auto">
        
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            <h1 className="font-serif text-[32px] font-bold text-ink">List Your Property</h1>
            <span className="text-ink-light font-medium text-sm bg-white border border-border px-3 py-1 rounded-full">Step {step} of 5</span>
          </div>
          <div className="w-full bg-border rounded-full h-2 overflow-hidden">
            <div 
              className="bg-brand-teal h-2 rounded-full transition-all duration-500 ease-out" 
              style={{ width: `${(step / 5) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white rounded-[24px] border border-border shadow-sm p-6 md:p-10">
          
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 text-brand-teal mb-2">
                <div className="w-12 h-12 bg-brand-teal-pale rounded-xl flex items-center justify-center"><Home size={24} /></div>
                <h2 className="font-serif text-2xl font-bold text-ink">Basic Details</h2>
              </div>
              <p className="text-ink-light">Tell us about the room you are listing.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-bold text-ink mb-2">Property Type</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                    className="input-field bg-sand appearance-none"
                  >
                    <option value="Private room">Private room</option>
                    <option value="Shared room">Shared room</option>
                    <option value="Basement">Basement</option>
                    <option value="Full apartment">Full apartment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-ink mb-2">City</label>
                  <select 
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    className="input-field bg-sand appearance-none"
                  >
                    <option value="Brampton">Brampton</option>
                    <option value="Toronto">Toronto</option>
                    <option value="Surrey">Surrey</option>
                    <option value="Mississauga">Mississauga</option>
                  </select>
                </div>
              </div>
              
              <div className="pt-8 mt-8 border-t border-border flex justify-end">
                <button onClick={nextStep} className="btn-primary">Continue <ArrowRight size={18} /></button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 text-brand-teal mb-2">
                <div className="w-12 h-12 bg-brand-teal-pale rounded-xl flex items-center justify-center"><User size={24} /></div>
                <h2 className="font-serif text-2xl font-bold text-ink">Identity Verification</h2>
              </div>
              <p className="text-ink-light mb-6">We need to verify you are a real person to protect our tenants.</p>
              
              <label className="bg-sand border-2 border-dashed border-border-dark rounded-2xl p-8 text-center space-y-4 hover:border-brand-teal transition-colors group cursor-pointer block">
                <input type="file" className="hidden" accept="image/*,.pdf" />
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto text-ink-light group-hover:text-brand-teal shadow-sm"><CheckCircle2 size={32} /></div>
                <h3 className="font-bold text-ink">Upload Government ID</h3>
                <p className="text-sm text-ink-light">Driver's License, Passport, or National ID</p>
                <span className="btn-secondary mx-auto text-sm py-2 px-4 mt-2 inline-block">
                  Choose File
                </span>
              </label>
              
              <div className="pt-8 mt-8 border-t border-border flex justify-between">
                <button onClick={prevStep} className="text-ink-light hover:text-ink font-bold flex items-center gap-2"><ArrowLeft size={18} /> Back</button>
                <button onClick={nextStep} className="btn-primary">Verify & Continue <ArrowRight size={18} /></button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 text-brand-teal mb-2">
                <div className="w-12 h-12 bg-brand-teal-pale rounded-xl flex items-center justify-center"><FileText size={24} /></div>
                <h2 className="font-serif text-2xl font-bold text-ink">Property Ownership Proof</h2>
              </div>
              <p className="text-ink-light mb-6">Upload a document proving you own or have the right to rent this property.</p>
              
              <label className="bg-sand border-2 border-dashed border-border-dark rounded-2xl p-8 text-center space-y-4 hover:border-brand-teal transition-colors group cursor-pointer block">
                <input type="file" className="hidden" accept="image/*,.pdf,.doc,.docx" />
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto text-ink-light group-hover:text-brand-teal shadow-sm"><FileText size={32} /></div>
                <h3 className="font-bold text-ink">Upload Proof Document</h3>
                <p className="text-sm text-ink-light">Utility bill, property title, or primary lease agreement.</p>
                <span className="btn-secondary mx-auto text-sm py-2 px-4 mt-2 inline-block">
                  Choose File
                </span>
              </label>
              
              <div className="bg-brand-teal-pale border border-brand-teal/20 p-4 rounded-xl text-sm text-brand-teal font-medium flex items-start gap-3">
                <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
                <p>Listings with a Verified Property badge receive 3 times more serious inquiries.</p>
              </div>
              
              <div className="pt-8 mt-8 border-t border-border flex justify-between">
                <button onClick={prevStep} className="text-ink-light hover:text-ink font-bold flex items-center gap-2"><ArrowLeft size={18} /> Back</button>
                <button onClick={nextStep} className="btn-primary">Submit for Approval <ArrowRight size={18} /></button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 text-brand-teal mb-2">
                <div className="w-12 h-12 bg-brand-teal-pale rounded-xl flex items-center justify-center"><Camera size={24} /></div>
                <h2 className="font-serif text-2xl font-bold text-ink">Photos & Description</h2>
              </div>
              <p className="text-ink-light mb-6">Add at least 5 photos and a detailed description.</p>
              
              <label className="bg-sand border-2 border-dashed border-border-dark rounded-2xl p-8 text-center space-y-4 hover:border-brand-teal transition-colors group cursor-pointer block mb-6">
                <input type="file" className="hidden" accept="image/*" multiple />
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto text-ink-light group-hover:text-brand-teal shadow-sm"><Camera size={32} /></div>
                <h3 className="font-bold text-ink">Upload Photos (Min 5)</h3>
                <p className="text-sm text-ink-light">Include the bedroom, bathroom, kitchen, and common areas.</p>
                <span className="btn-secondary mx-auto text-sm py-2 px-4 mt-2 inline-block">
                  Select Photos
                </span>
              </label>

              <div>
                <label className="block text-sm font-bold text-ink mb-2">Description</label>
                <textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="input-field min-h-[140px] bg-sand" 
                  placeholder="Describe the room, house rules, and amenities..."
                ></textarea>
              </div>
              
              <div className="pt-8 mt-8 border-t border-border flex justify-between">
                <button onClick={prevStep} className="text-ink-light hover:text-ink font-bold flex items-center gap-2"><ArrowLeft size={18} /> Back</button>
                <button onClick={nextStep} className="btn-primary">Continue <ArrowRight size={18} /></button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 text-brand-teal mb-2">
                <div className="w-12 h-12 bg-brand-teal-pale rounded-xl flex items-center justify-center"><DollarSign size={24} /></div>
                <h2 className="font-serif text-2xl font-bold text-ink">Set Price & Publish</h2>
              </div>
              <p className="text-ink-light mb-6">NestArrival is 100% free. We never take a commission from your rent.</p>
              
              <div className="bg-sand p-6 rounded-2xl border border-border">
                <label className="block text-sm font-bold text-ink mb-2">Monthly Rent (CAD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-light font-bold">$</span>
                  <input 
                    type="number" 
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                    className="input-field pl-8 text-lg font-bold bg-white" 
                    placeholder="1100" 
                  />
                </div>
                <p className="text-sm text-brand-teal font-medium mt-3 flex items-center gap-2">
                  <Zap size={16} /> Suggested market range: $1,000 - $1,250 based on nearby listings.
                </p>
              </div>
              
              <div className="pt-8 mt-8 border-t border-border flex justify-between">
                <button onClick={prevStep} className="text-ink-light hover:text-ink font-bold flex items-center gap-2"><ArrowLeft size={18} /> Back</button>
                <button onClick={handlePublish} disabled={loading} className="btn-primary px-8">
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'Publish Listing'}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Premium Upgrade Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm">
          <div className="bg-white border-2 border-gold rounded-[24px] w-full max-w-3xl overflow-hidden shadow-2xl animate-fadeIn flex flex-col md:flex-row">
            
            <div className="md:w-2/5 bg-gradient-to-br from-gold to-yellow-500 p-8 text-center flex flex-col justify-center text-white">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md shadow-inner border border-white/30">
                <Zap size={40} />
              </div>
              <h2 className="font-serif text-3xl font-bold mb-3">Upgrade to Premium</h2>
              <p className="text-white/90 text-[15px] font-medium leading-relaxed">Get 5x more visibility and fill your room faster.</p>
            </div>

            <div className="md:w-3/5 p-8 md:p-10 bg-white">
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-gold shrink-0 mt-0.5" size={24} />
                  <p className="text-ink font-medium text-[15px]">Top placement in all search results in your city</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-gold shrink-0 mt-0.5" size={24} />
                  <p className="text-ink font-medium text-[15px]">First shown to every $19 Fast Track tenant</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-gold shrink-0 mt-0.5" size={24} />
                  <p className="text-ink font-medium text-[15px]">Gold 'Premium Verified' badge on your listing</p>
                </div>
              </div>
              
              <div className="bg-sand p-6 rounded-2xl border border-gold/30 text-center mb-8 shadow-sm">
                <span className="text-ink-lighter line-through text-sm font-bold">$49/month</span>
                <div className="text-[40px] font-bold text-gold mb-1 leading-none">$29<span className="text-lg text-ink-light font-medium">/mo</span></div>
                <p className="text-[11px] text-gold uppercase tracking-wider font-bold bg-gold/10 inline-block px-3 py-1 rounded-full mt-2">Early Adopter Offer</p>
              </div>

              <div className="flex flex-col gap-3">
                <button onClick={upgradePremium} disabled={loading} className="w-full bg-gold hover:bg-yellow-500 text-white font-bold py-4 rounded-xl transition-all shadow-md hover:-translate-y-0.5 flex justify-center items-center">
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'Pay $29 and Upgrade'}
                </button>
                <button onClick={skipPremium} className="w-full py-4 text-ink-light hover:text-ink font-bold transition-colors">
                  No thanks, continue with Free
                </button>
              </div>
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
}
