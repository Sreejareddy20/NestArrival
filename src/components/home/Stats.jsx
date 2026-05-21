import { ShieldCheck, Zap, Users } from 'lucide-react';

export default function Stats() {
  return (
    <section className="bg-slate-950 py-16 border-y border-slate-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 divide-y md:divide-y-0 md:divide-x divide-slate-800">
          
          <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
            <div className="bg-primary-900/30 p-4 rounded-full mb-4 text-primary-400">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">100% Verified</h3>
            <p className="text-slate-400 text-sm max-w-xs">
              Every room and owner will be strictly verified before our public launch.
            </p>
          </div>

          <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
            <div className="bg-blue-900/30 p-4 rounded-full mb-4 text-blue-400">
              <Zap size={32} />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">Fast Direct Responses</h3>
            <p className="text-slate-400 text-sm max-w-xs">
              No middleman delays. Connect directly with serious owners ready to rent.
            </p>
          </div>

          <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
            <div className="bg-brand-accent/20 p-4 rounded-full mb-4 text-brand-accent">
              <Users size={32} />
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">Zero Commission</h3>
            <p className="text-slate-400 text-sm max-w-xs">
              We never take a cut of your rent. Tenants browse for free, owners list for free.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
