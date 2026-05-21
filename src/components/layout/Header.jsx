import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { X, Menu, Home, User, Bell, LogOut, Settings, Heart } from 'lucide-react';

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = location.pathname.includes('/dashboard');
  const role = new URLSearchParams(location.search).get('role') || 'tenant';
  
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const bannerClosed = localStorage.getItem('bannerClosed');
    if (bannerClosed && bannerVisible) {
      setTimeout(() => setBannerVisible(false), 0);
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeBanner = () => {
    setBannerVisible(false);
    localStorage.setItem('bannerClosed', 'true');
  };

  return (
    <>
      {bannerVisible && (
        <div className="bg-gradient-to-r from-ink via-brand-teal-d to-ink text-white px-4 py-2 text-xs md:text-sm flex justify-center items-center relative overflow-hidden">
          <div className="flex items-center gap-2 z-10">
            <span className="bg-brand-teal-l/20 border border-brand-teal-l/40 text-brand-teal-l text-[10px] uppercase font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal-l animate-pulse"></span>
              Pre-Launch
            </span>
            <p className="font-medium text-white/90">Get Early Access: Sign up for the waitlist today!</p>
          </div>
          <button onClick={closeBanner} className="absolute right-4 hover:text-white/70 z-10" aria-label="Close banner">
            <X size={16} />
          </button>
        </div>
      )}
      
      <header className={`w-full sticky top-0 z-50 transition-all duration-300 bg-white/90 backdrop-blur-xl border-b border-black/5 ${scrolled ? 'shadow-sm' : ''} ${bannerVisible ? 'top-[42px]' : 'top-0'}`}>
        <div className="max-w-[1280px] mx-auto px-5 h-[68px] flex items-center justify-between">
          
          <Link to="/" className="flex items-center gap-2.5 text-decoration-none">
            <div className="w-9 h-9 bg-brand-teal rounded-[10px] flex items-center justify-center text-white">
              <Home size={20} />
            </div>
            <span className="font-serif text-[20px] font-bold text-ink tracking-tight">
              <span className="text-brand-teal">Nest</span>Arrival
            </span>
          </Link>
          
          <div className="hidden md:flex items-center gap-2 text-[14px] font-medium">
            {(!isLoggedIn || role === 'tenant') && (
              <Link to="/search" className="text-ink-light hover:text-ink hover:bg-sand px-3.5 py-2 rounded-lg transition-all">Browse Rooms</Link>
            )}
            {(!isLoggedIn || role === 'owner') && (
              <Link to="/list-property" className="text-ink-light hover:text-ink hover:bg-sand px-3.5 py-2 rounded-lg transition-all">List Property</Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-2.5 relative">
            {isLoggedIn ? (
              <>
                <div className="relative">
                  <button onClick={() => {setNotificationsOpen(!notificationsOpen); setProfileOpen(false)}} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ink-light hover:text-ink hover:bg-sand transition-colors relative">
                    <Bell size={18} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-coral rounded-full border border-white"></span>
                  </button>
                  
                  {notificationsOpen && (
                    <div className="absolute top-[52px] right-0 w-80 bg-white rounded-2xl shadow-xl border border-border overflow-hidden z-50 animate-fadeIn">
                      <div className="p-4 border-b border-border flex justify-between items-center bg-sand/30">
                        <h3 className="font-bold text-ink">Notifications</h3>
                        <button onClick={() => setNotificationsOpen(false)} className="text-ink-light hover:text-ink"><X size={16}/></button>
                      </div>
                      <div className="max-h-[300px] overflow-y-auto">
                        <div className="p-4 border-b border-border hover:bg-sand/30 cursor-pointer transition-colors">
                          <p className="text-sm text-ink mb-1"><span className="font-bold">System</span> Your identity was verified successfully.</p>
                          <span className="text-xs text-ink-light">Just now</span>
                        </div>
                        <div className="p-4 hover:bg-sand/30 cursor-pointer transition-colors">
                          <p className="text-sm text-ink mb-1"><span className="font-bold">David L.</span> accepted your tour request.</p>
                          <span className="text-xs text-ink-light">2 hours ago</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="relative">
                  <button onClick={() => {setProfileOpen(!profileOpen); setNotificationsOpen(false)}} className="w-10 h-10 rounded-full bg-brand-teal-pale text-brand-teal flex items-center justify-center border-2 border-brand-teal-pale hover:border-brand-teal transition-colors">
                     <User size={18} />
                  </button>
                  
                  {profileOpen && (
                    <div className="absolute top-[52px] right-0 w-56 bg-white rounded-2xl shadow-xl border border-border overflow-hidden z-50 animate-fadeIn">
                      <div className="p-4 border-b border-border bg-sand/30">
                        <h3 className="font-bold text-ink">My Account</h3>
                        <p className="text-xs text-ink-light truncate">john.doe@example.com</p>
                      </div>
                      <div className="p-2 flex flex-col">
                        <Link to={`/dashboard${location.search.includes('role=owner') ? '?role=owner' : '?role=tenant'}&tab=messages`} onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-ink font-medium hover:bg-sand rounded-xl transition-colors"><Home size={16}/> Dashboard</Link>
                        <Link to={`/dashboard${location.search.includes('role=owner') ? '?role=owner' : '?role=tenant'}&tab=${location.search.includes('role=owner') ? 'listings' : 'saved'}`} onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-ink font-medium hover:bg-sand rounded-xl transition-colors"><Heart size={16}/> {location.search.includes('role=owner') ? 'My Listings' : 'Saved Rooms'}</Link>
                        <Link to={`/dashboard${location.search.includes('role=owner') ? '?role=owner' : '?role=tenant'}&tab=settings`} onClick={() => setProfileOpen(false)} className="flex items-center gap-2 px-3 py-2 text-sm text-ink font-medium hover:bg-sand rounded-xl transition-colors"><Settings size={16}/> Settings</Link>
                        <div className="h-px bg-border my-1 w-full"></div>
                        <button onClick={() => {setProfileOpen(false); navigate('/');}} className="flex items-center gap-2 px-3 py-2 text-sm text-coral font-bold hover:bg-coral/5 rounded-xl transition-colors text-left"><LogOut size={16}/> Log Out</button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-[14px] font-semibold text-ink px-[18px] py-[9px] rounded-full border-[1.5px] border-border-dark bg-transparent hover:border-brand-teal hover:text-brand-teal hover:bg-brand-teal-pale transition-all">
                  Log in
                </Link>
                <Link to="/signup" className="text-[14px] font-semibold text-white px-[20px] py-[9px] rounded-full bg-brand-teal border-none hover:bg-brand-teal-d hover:-translate-y-[1px] shadow-[0_4px_14px_rgba(0,155,141,0.3)] hover:shadow-[0_8px_24px_rgba(0,155,141,0.4)] transition-all">
                  Join Waitlist
                </Link>
              </>
            )}
          </div>
          
          <button 
            className="md:hidden text-ink"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu />
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-border px-5 py-4 flex flex-col gap-4 shadow-lg absolute w-full left-0 top-[68px]">
            {(!isLoggedIn || role === 'tenant') && (
              <Link to="/search" className="text-ink-light font-medium" onClick={() => setMobileMenuOpen(false)}>Browse Rooms</Link>
            )}
            {(!isLoggedIn || role === 'owner') && (
              <Link to="/list-property" className="text-ink-light font-medium" onClick={() => setMobileMenuOpen(false)}>List Property</Link>
            )}
            <div className="h-px bg-border my-2 w-full"></div>
            {isLoggedIn ? (
              <Link to="/dashboard" className="text-brand-teal font-semibold flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <User size={16} /> My Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-ink font-semibold" onClick={() => setMobileMenuOpen(false)}>Log in</Link>
                <Link to="/signup" className="text-brand-teal font-bold" onClick={() => setMobileMenuOpen(false)}>Join the Waitlist</Link>
              </>
            )}
          </div>
        )}
      </header>
    </>
  );
}
