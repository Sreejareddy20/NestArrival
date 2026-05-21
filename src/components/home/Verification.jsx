import { Shield, Fingerprint, Smartphone, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Verification() {
  return (
    <section className="py-24 px-5 bg-sand">
      <div className="max-w-[1280px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-5 h-0.5 bg-brand-teal rounded-full"></div>
          <span className="text-[12px] font-bold text-brand-teal tracking-[1.5px] uppercase">Bank-Grade Verification</span>
        </div>
        
        <h2 className="font-serif text-[32px] md:text-[46px] font-semibold text-ink leading-[1.1] tracking-[-1px] mb-4">
          100% verified. <em className="italic text-brand-teal not-italic">0% scams.</em>
        </h2>
        
        <p className="text-[17px] text-ink-light leading-[1.72] max-w-[540px] mx-auto mb-16">
          We manually verify every owner and tenant to ensure a safe, scam-free environment before anyone pays a dime.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Owner Identity */}
          <div className="bg-white border-2 border-brand-teal rounded-[20px] p-8 text-left relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-teal-pale to-transparent opacity-100"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className="w-[52px] h-[52px] bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center">
                  <Fingerprint size={28} />
                </div>
                <div className="w-6 h-6 rounded-full bg-brand-teal border-2 border-brand-teal flex items-center justify-center text-white">
                  <span className="text-sm font-bold">✓</span>
                </div>
              </div>
              <h3 className="font-sans text-[16px] font-bold text-ink mb-1 tracking-[-0.2px]">Owner Identity</h3>
              <p className="text-[13px] font-bold text-brand-teal mb-3 uppercase tracking-wide">Government ID Match</p>
              <p className="text-[14px] text-ink-light leading-relaxed">We match the owner's face to their passport or driver's license.</p>
            </div>
          </div>
          
          {/* Property Title */}
          <div className="bg-white border-2 border-brand-teal rounded-[20px] p-8 text-left relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-teal-pale to-transparent opacity-100"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className="w-[52px] h-[52px] bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center">
                  <FileText size={28} />
                </div>
                <div className="w-6 h-6 rounded-full bg-brand-teal border-2 border-brand-teal flex items-center justify-center text-white">
                  <span className="text-sm font-bold">✓</span>
                </div>
              </div>
              <h3 className="font-sans text-[16px] font-bold text-ink mb-1 tracking-[-0.2px]">Property Title</h3>
              <p className="text-[13px] font-bold text-brand-teal mb-3 uppercase tracking-wide">Deed & Tax Match</p>
              <p className="text-[14px] text-ink-light leading-relaxed">We verify they actually own the home via public tax records.</p>
            </div>
          </div>

          {/* Financial Proof */}
          <div className="bg-white border-2 border-border rounded-[20px] p-8 text-left relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg shadow-sm group hover:border-border-dark">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className="w-[52px] h-[52px] bg-gold-pale text-gold rounded-2xl flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Shield size={28} />
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-border-dark flex items-center justify-center group-hover:border-gold transition-colors"></div>
              </div>
              <h3 className="font-sans text-[16px] font-bold text-ink mb-1 tracking-[-0.2px]">Financial Proof</h3>
              <p className="text-[13px] font-bold text-gold mb-3 uppercase tracking-wide">For Tenants</p>
              <p className="text-[14px] text-ink-light leading-relaxed">Optional proof of funds or employment letter to stand out.</p>
            </div>
          </div>

          {/* Device Security */}
          <div className="bg-white border-2 border-border rounded-[20px] p-8 text-left relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg shadow-sm group hover:border-border-dark">
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div className="w-[52px] h-[52px] bg-[#ECFDF5] text-success rounded-2xl flex items-center justify-center group-hover:bg-success/20 transition-colors">
                  <Smartphone size={28} />
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-border-dark flex items-center justify-center group-hover:border-success transition-colors"></div>
              </div>
              <h3 className="font-sans text-[16px] font-bold text-ink mb-1 tracking-[-0.2px]">Device Security</h3>
              <p className="text-[13px] font-bold text-success mb-3 uppercase tracking-wide">Anti-Fraud</p>
              <p className="text-[14px] text-ink-light leading-relaxed">We detect fake IPs, VPNs, and multiple accounts.</p>
            </div>
          </div>
        </div>
        
        <div className="mt-12">
          <Link to="/list-property" className="text-brand-teal font-bold hover:underline">Learn more about our verification process &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
