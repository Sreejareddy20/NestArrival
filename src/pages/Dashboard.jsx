import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  MessageSquare, Heart, Settings, LogOut, Trash2, Calendar, 
  FileText, Key, Star, X, Zap, Home, Search, Send, MoreVertical,
  CheckCircle, Shield, CreditCard, ChevronRight, User, DollarSign
} from 'lucide-react';
import { mockRooms } from '../data/mockRooms';

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialRole = queryParams.get('role') || 'tenant';
  
  const [activeTab, setActiveTab] = useState(queryParams.get('tab') || 'messages');
  const [role, setRole] = useState(initialRole); 
  
  useEffect(() => {
    const tab = new URLSearchParams(location.search).get('tab');
    if (tab) setActiveTab(tab);
  }, [location.search]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [isVerified, setIsVerified] = useState(initialRole === 'owner');
  
  // Modals state
  const [modalType, setModalType] = useState(null); // 'tour', 'agreement', 'movein', 'review', 'fasttrack'
  
  const savedRooms = [mockRooms[0], mockRooms[1]];

  const handleLogout = () => navigate('/');
  const handleDeleteAccount = () => { alert("Account deleted."); navigate('/'); };
  const closeModal = () => setModalType(null);

  // Mock chat data
  const [activeChat, setActiveChat] = useState(1);
  const chats = [
    { id: 1, name: 'Ranjit S.', role: 'Owner', lastMsg: 'Perfect! Saturday 2pm works great.', time: '10:42 AM', unread: 0, verified: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80' },
    { id: 2, name: 'Priya M.', role: 'Tenant', lastMsg: 'Is the deposit negotiable?', time: 'Yesterday', unread: 2, verified: true, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&q=80' },
    { id: 3, name: 'David L.', role: 'Owner', lastMsg: 'Yes, utilities are included.', time: 'Tuesday', unread: 0, verified: true, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80' },
  ];

  return (
    <div className="flex flex-col flex-grow bg-sand/50">
      {/* HEADER SECTION */}
      <div className="bg-white border-b border-border py-8 px-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal-pale/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <div className="flex items-center gap-6">
            <div className="w-[84px] h-[84px] rounded-[24px] overflow-hidden border-4 border-white shadow-sm shrink-0">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&q=80" alt="John Doe" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mb-1">John Doe</h1>
              <div className="flex items-center gap-2 text-ink-light">
                {isPremium ? (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-gold to-yellow-500 text-white text-xs font-bold rounded-full shadow-md shadow-gold/20 border border-gold-400">
                    <Zap size={12} fill="currentColor" />
                    Premium {role === 'tenant' ? 'Tenant' : 'Owner'}
                  </span>
                ) : isVerified ? (
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-success/10 text-success text-xs font-bold rounded-full border border-success/20">
                    <Shield size={12} fill="currentColor" />
                    Verified {role === 'tenant' ? 'Tenant' : 'Owner'}
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 px-2.5 py-1 bg-coral/10 text-coral text-xs font-bold rounded-full border border-coral/20">
                    <Shield size={12} fill="currentColor" />
                    Unverified
                  </span>
                )}
                <span className="text-xs text-ink-lighter font-medium">Joined May 2026</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-[1200px] mx-auto w-full px-5 py-8">
        {!isVerified && (
          <div className="bg-coral/10 border border-coral/20 rounded-[24px] p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 animate-fadeIn">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-coral/20 text-coral rounded-full flex items-center justify-center shrink-0">
                <Shield size={24} fill="currentColor" />
              </div>
              <div>
                <h3 className="font-bold text-ink text-lg">Verify your identity to message owners</h3>
                <p className="text-sm text-ink-light mt-1">For everyone's safety, NestArrival requires all tenants to be verified before securing a room.</p>
              </div>
            </div>
            <button onClick={() => setModalType('tenant_verify')} className="btn-primary bg-coral hover:bg-red-600 shadow-coral/20 shrink-0 border-none">
              Verify Now
            </button>
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SIDEBAR */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-[24px] border border-border shadow-sm p-4 sticky top-24">
            <div className="space-y-1">
              <div className="px-4 pb-2 pt-1 text-xs font-bold text-ink-lighter uppercase tracking-wider">Dashboard</div>
              <button 
                onClick={() => setActiveTab('messages')}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 ${activeTab === 'messages' ? 'bg-brand-teal text-white shadow-md' : 'text-ink hover:bg-sand'}`}
              >
                <div className="flex items-center gap-3"><MessageSquare size={18} /> Messages</div>
                {activeTab !== 'messages' && <span className="bg-coral text-white text-[10px] px-2 py-0.5 rounded-full">2</span>}
              </button>
              
              {role === 'tenant' && (
                <>
                  <button 
                    onClick={() => setActiveTab('saved')}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 ${activeTab === 'saved' ? 'bg-brand-teal text-white shadow-md' : 'text-ink hover:bg-sand'}`}
                  >
                    <div className="flex items-center gap-3"><Heart size={18} /> Saved & Fast Track</div>
                    {activeTab !== 'saved' && <span className="text-xs text-ink-light font-medium">2 rooms</span>}
                  </button>
                  <button 
                    onClick={() => navigate('/search')}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 text-ink hover:bg-sand`}
                  >
                    <div className="flex items-center gap-3"><Search size={18} /> Search Rooms</div>
                  </button>
                </>
              )}
              
              {role === 'owner' && (
                <button 
                  onClick={() => setActiveTab('listings')}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 ${activeTab === 'listings' ? 'bg-brand-teal text-white shadow-md' : 'text-ink hover:bg-sand'}`}
                >
                  <div className="flex items-center gap-3"><Home size={18} /> My Listings</div>
                </button>
              )}
            </div>

            <div className="mt-6 mb-2 h-px bg-border"></div>
            
            <div className="space-y-1">
              <div className="px-4 pb-2 pt-3 text-xs font-bold text-ink-lighter uppercase tracking-wider">Account</div>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold transition-all duration-200 ${activeTab === 'settings' ? 'bg-brand-teal text-white shadow-md' : 'text-ink hover:bg-sand'}`}
              >
                <Settings size={18} /> Settings
              </button>
            </div>
          </div>
        </div>

        {/* CONTENT PANELS */}
        <div className="lg:col-span-3">
          
          {/* MESSAGES TAB */}
          {activeTab === 'messages' && (
            <div className="bg-white rounded-[24px] border border-border shadow-sm overflow-hidden flex flex-col md:flex-row h-[700px]">
              {/* Chat List */}
              <div className="w-full md:w-[320px] border-b md:border-b-0 md:border-r border-border flex flex-col bg-white">
                <div className="p-5 border-b border-border">
                  <h2 className="font-serif text-xl font-bold text-ink mb-4">Inbox</h2>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-lighter" />
                    <input type="text" placeholder="Search messages..." className="w-full bg-sand border-none rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all" />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
                  {chats.map(chat => (
                    <button 
                      key={chat.id}
                      onClick={() => setActiveChat(chat.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex gap-3 items-start ${activeChat === chat.id ? 'bg-brand-teal-pale border border-brand-teal/20' : 'hover:bg-sand border border-transparent'}`}
                    >
                      <div className="relative shrink-0">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-border">
                          <img src={chat.avatar} alt={chat.name} className="w-full h-full object-cover" />
                        </div>
                        {chat.unread > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral rounded-full border-2 border-white"></span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-0.5">
                          <h4 className="font-bold text-ink text-sm truncate">{chat.name}</h4>
                          <span className="text-[10px] font-bold text-ink-lighter">{chat.time}</span>
                        </div>
                        <div className="text-[11px] text-brand-teal font-bold mb-1 flex items-center gap-1">
                          <CheckCircle size={10} /> Verified {chat.role}
                        </div>
                        <p className={`text-xs truncate ${chat.unread > 0 ? 'text-ink font-semibold' : 'text-ink-light'}`}>
                          {chat.lastMsg}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Active Chat */}
              <div className="flex-1 flex flex-col bg-sand/30 relative">
                <div className="h-[72px] border-b border-border bg-white px-6 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                      <img src={chats.find(c => c.id === activeChat)?.avatar} alt="Active chat" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold text-ink text-base">{chats.find(c => c.id === activeChat)?.name}</h3>
                      <p className="text-xs text-success font-medium flex items-center gap-1">● Online</p>
                    </div>
                  </div>
                  <button className="text-ink-light hover:text-ink w-10 h-10 flex items-center justify-center rounded-full hover:bg-sand transition-colors"><MoreVertical size={20}/></button>
                </div>
                
                {/* Clean Quick Actions Bar */}
                <div className="bg-white/60 backdrop-blur-md border-b border-border px-6 py-2 flex items-center justify-between gap-4 shrink-0 z-10 sticky top-0">
                  <span className="text-ink-lighter uppercase tracking-wider text-[10px] font-bold hidden sm:block">Quick Actions</span>
                  <div className="flex items-center gap-1 overflow-x-auto custom-scrollbar pb-1 sm:pb-0">
                    {role === 'tenant' ? (
                      <>
                        <button onClick={() => setModalType('tour')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><Calendar size={14}/> Schedule Tour</button>
                        <button onClick={() => setModalType('agreement')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><FileText size={14}/> Agreement</button>
                        <button onClick={() => setModalType('movein')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><Key size={14}/> Move-In</button>
                        <button onClick={() => setModalType('review')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><Star size={14}/> Review</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => setModalType('tenant_profile')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><User size={14}/> View Profile</button>
                        <button onClick={() => setModalType('tour')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><Calendar size={14}/> Propose Tour</button>
                        <button onClick={() => setModalType('agreement')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><FileText size={14}/> Send Agreement</button>
                        <button onClick={() => setModalType('request_rent')} className="flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink-light hover:text-brand-teal hover:bg-brand-teal-pale transition-colors px-3 py-1.5 rounded-lg"><DollarSign size={14}/> Request Rent</button>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  <div className="text-center text-xs font-bold text-ink-lighter uppercase tracking-wider my-4">Today, 10:24 AM</div>
                  
                  <div className="flex justify-end">
                    <div className="max-w-[75%] bg-brand-teal text-white rounded-2xl rounded-tr-sm px-5 py-3 shadow-sm">
                      <p className="text-sm">Hi Ranjit! I saw your listing for the private room in Brampton. Is it still available?</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-start">
                    <div className="max-w-[75%] bg-white border border-border text-ink rounded-2xl rounded-tl-sm px-5 py-3 shadow-sm">
                      <p className="text-sm">Yes, it's available from the 1st! It's a private room with WiFi and laundry included. $900/month.</p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="max-w-[75%] bg-brand-teal text-white rounded-2xl rounded-tr-sm px-5 py-3 shadow-sm">
                      <p className="text-sm">That sounds great! Can I schedule a video walkthrough this weekend?</p>
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="max-w-[75%] bg-white border border-border text-ink rounded-2xl rounded-tl-sm px-5 py-3 shadow-sm">
                      <p className="text-sm">Of course! Saturday at 2pm works for me. I'll send you the link. 😊</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white border-t border-border shrink-0">
                  <div className="flex items-end gap-3 bg-sand rounded-2xl border border-border p-2 focus-within:border-brand-teal/50 focus-within:bg-white transition-all">
                    <textarea 
                      placeholder="Type a message..." 
                      className="flex-1 bg-transparent border-none resize-none outline-none p-2 text-sm text-ink max-h-[120px] min-h-[40px]"
                      rows={1}
                    ></textarea>
                    <button className="w-10 h-10 bg-brand-teal text-white rounded-xl flex items-center justify-center shrink-0 hover:bg-brand-teal-d transition-colors shadow-sm">
                      <Send size={18} className="ml-1" />
                    </button>
                  </div>
                  <div className="text-center mt-3 text-[10px] text-ink-light font-medium flex items-center justify-center gap-1.5">
                    <Shield size={10} /> End-to-end encrypted chat between verified users
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SAVED & FAST TRACK TAB */}
          {activeTab === 'saved' && role === 'tenant' && (
            <div className="space-y-6 animate-fadeUp">
              <div className="flex items-end justify-between mb-2">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-ink">Saved & Fast Track</h2>
                  <p className="text-ink-light mt-1">Manage your shortlisted rooms and priority connections.</p>
                </div>
              </div>

              {/* Fast Track Promo Box */}
              {!isPremium ? (
                <div className="relative overflow-hidden bg-gradient-to-br from-gold/10 to-gold-pale border border-gold/30 rounded-[24px] p-8 shadow-sm">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gold/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-gold/20 text-gold-700 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">
                        <Zap size={14} fill="currentColor"/> Priority Access
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-ink mb-2">Complete Fast Track Checkout</h3>
                      <p className="text-ink-light max-w-md">You have 1 room pending Fast Track priority. Jump to the top of the owner's inbox and get guaranteed replies.</p>
                    </div>
                    <button onClick={() => setModalType('fasttrack')} className="shrink-0 bg-gold text-white font-bold py-3.5 px-8 rounded-xl hover:bg-yellow-500 shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                      Pay $19.00
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative overflow-hidden bg-success/10 border border-success/20 rounded-[24px] p-8 shadow-sm mb-6">
                   <div className="flex items-center gap-4">
                     <div className="w-12 h-12 bg-success text-white rounded-full flex items-center justify-center shrink-0 shadow-sm">
                       <Shield size={24} fill="currentColor" />
                     </div>
                     <div>
                       <h3 className="font-bold text-ink text-lg">Verified {role === 'tenant' ? 'Tenant' : 'Owner'}</h3>
                       <p className="text-sm text-ink-light mt-1">You have priority access and enhanced visibility on NestArrival.</p>
                     </div>
                   </div>
                </div>
              )}

              <h3 className="font-bold text-ink text-lg mt-8 mb-4">Your Saved Rooms</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedRooms.map(room => (
                  <div key={room.id} className="bg-white rounded-[24px] border border-border shadow-sm hover:shadow-md transition-all group overflow-hidden flex flex-col">
                    <div className="relative h-48 overflow-hidden">
                      <img src={room.images[0]} alt="Room" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-coral shadow-sm hover:scale-110 transition-transform">
                        <Heart size={20} fill="currentColor" />
                      </button>
                      <div className="absolute bottom-4 left-4 px-3 py-1 bg-ink/80 backdrop-blur text-white text-xs font-bold rounded-lg border border-white/10">
                        {room.type}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-ink text-lg line-clamp-1">{room.title}</h3>
                        <div className="font-serif font-bold text-xl text-brand-teal">${room.price}<span className="text-xs text-ink-light font-sans font-normal">/mo</span></div>
                      </div>
                      <p className="text-sm text-ink-light mb-4 flex items-center gap-1.5">📍 {room.city}</p>
                      
                      <div className="mt-auto pt-4 border-t border-border flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-border-dark/30 flex items-center justify-center text-ink text-xs font-bold">O</div>
                          <div className="text-xs font-bold text-ink">Owner <span className="text-gold">★ 4.9</span></div>
                        </div>
                        <button className="text-sm font-bold text-brand-teal hover:text-brand-teal-d flex items-center gap-1 transition-colors">
                          View Details <ChevronRight size={16}/>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MY LISTINGS TAB (Owner) */}
          {activeTab === 'listings' && role === 'owner' && (
            <div className="space-y-6 animate-fadeUp">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-ink">My Listings</h2>
                  <p className="text-ink-light mt-1">Manage your properties and view performance.</p>
                </div>
                <button className="btn-primary py-2.5 px-5"><Home size={18}/> Add New Listing</button>
              </div>

              <div className="bg-white rounded-[24px] border border-border shadow-sm p-8 text-center flex flex-col items-center justify-center py-16">
                <div className="w-20 h-20 bg-sand rounded-full flex items-center justify-center mb-4">
                  <Home size={32} className="text-ink-lighter" />
                </div>
                <h3 className="font-serif text-xl font-bold text-ink mb-2">No active listings yet</h3>
                <p className="text-ink-light max-w-sm mb-6">Create your first listing to start receiving inquiries from verified tenants.</p>
                <button className="btn-primary">Create Your Listing</button>
              </div>
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="bg-white rounded-[24px] border border-border shadow-sm overflow-hidden animate-fadeUp">
              <div className="p-8 border-b border-border">
                <h2 className="font-serif text-3xl font-bold text-ink">Account Settings</h2>
                <p className="text-ink-light mt-1">Manage your profile, security, and preferences.</p>
              </div>
              
              <div className="p-8 space-y-8 max-w-2xl">
                
                {/* Profile Section */}
                <section>
                  <h3 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">Profile Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Full Name</label>
                      <input type="text" defaultValue="John Doe" className="input-field bg-sand border-transparent focus:bg-white" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Email Address</label>
                      <input type="email" defaultValue="john@example.com" className="input-field bg-sand border-transparent focus:bg-white" disabled />
                      <p className="text-[10px] text-ink-lighter mt-1 ml-1">Email cannot be changed after verification.</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <button className="btn-secondary py-2.5 text-sm">Save Changes</button>
                  </div>
                </section>

                <div className="h-px bg-border"></div>

                {/* Verification Section */}
                <section>
                  <h3 className="text-sm font-bold text-ink uppercase tracking-wider mb-4">Verification Status</h3>
                  {isVerified ? (
                    <div className="bg-success/5 border border-success/20 rounded-xl p-5 flex items-start gap-4">
                      <div className="w-10 h-10 bg-success/10 text-success rounded-full flex items-center justify-center shrink-0">
                        <Shield size={20} fill="currentColor"/>
                      </div>
                      <div>
                        <h4 className="font-bold text-ink text-sm">Fully Verified {role === 'tenant' ? 'Tenant' : 'Owner'}</h4>
                        <p className="text-xs text-ink-light mt-1 leading-relaxed">Your Government ID and Liveness check were approved on May 12, 2026. You have full access to connect with other verified users.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-coral/5 border border-coral/20 rounded-xl p-5 flex items-start gap-4">
                      <div className="w-10 h-10 bg-coral/10 text-coral rounded-full flex items-center justify-center shrink-0">
                        <Shield size={20} fill="currentColor"/>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-ink text-sm">Unverified Account</h4>
                        <p className="text-xs text-ink-light mt-1 leading-relaxed">You need to verify your identity to message owners and schedule tours.</p>
                        <button onClick={() => setModalType('tenant_verify')} className="mt-3 btn-secondary py-2 text-xs">Verify Now</button>
                      </div>
                    </div>
                  )}
                </section>

                <div className="h-px bg-border"></div>

                {/* Danger Zone */}
                <section>
                  <h3 className="text-sm font-bold text-coral uppercase tracking-wider mb-4">Danger Zone</h3>
                  <div className="space-y-3">
                    <button onClick={handleLogout} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-sand border border-border rounded-xl text-ink font-bold hover:bg-border transition-colors">
                      <LogOut size={18} className="text-ink-light" /> Log Out
                    </button>

                    {!showDeleteConfirm ? (
                      <button onClick={() => setShowDeleteConfirm(true)} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white border border-coral/30 text-coral font-bold rounded-xl hover:bg-coral/5 transition-colors">
                        <Trash2 size={18} /> Delete Account
                      </button>
                    ) : (
                      <div className="p-6 border border-coral/40 bg-coral/5 rounded-2xl space-y-4 animate-fadeUp">
                        <h4 className="font-bold text-coral">Are you absolutely sure?</h4>
                        <p className="text-sm text-ink-light">This action cannot be undone. All your messages, saved rooms, and personal data will be permanently deleted from our servers.</p>
                        <div className="flex flex-wrap gap-3 pt-2">
                          <button onClick={handleDeleteAccount} className="bg-coral text-white font-bold py-2.5 px-6 rounded-xl text-sm shadow-sm hover:bg-red-600 transition-colors">Yes, Delete My Account</button>
                          <button onClick={() => setShowDeleteConfirm(false)} className="bg-white text-ink border border-border font-bold py-2.5 px-6 rounded-xl text-sm hover:bg-sand transition-colors">Cancel</button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
                
              </div>
            </div>
          )}
        </div>
      </div>
      </div>

      {/* --- MODALS --- */}
      
      {/* 1. Schedule Tour Modal */}
      {modalType === 'tour' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative shadow-2xl border border-border overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-teal-pale to-transparent opacity-50"></div>
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-sand text-ink-light hover:text-ink hover:bg-border transition-colors z-50"><X size={18} /></button>
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white shadow-sm border border-border text-brand-teal rounded-2xl flex items-center justify-center mb-6"><Calendar size={28} /></div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-2">Schedule Video Tour</h2>
              <p className="text-ink-light text-sm mb-6">Select a time to view the property via WhatsApp or Zoom. The owner will confirm the slot.</p>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Select Date</label>
                  <input type="date" className="input-field" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink-light mb-1.5 ml-1">Select Time Slot</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="py-2.5 border border-brand-teal bg-brand-teal-pale text-brand-teal font-bold rounded-xl text-xs">10:00 AM</button>
                    <button className="py-2.5 border border-border bg-white text-ink hover:border-brand-teal/50 font-medium rounded-xl text-xs transition-colors">02:00 PM</button>
                    <button className="py-2.5 border border-border bg-white text-ink hover:border-brand-teal/50 font-medium rounded-xl text-xs transition-colors">04:30 PM</button>
                  </div>
                </div>
              </div>
              
              <button onClick={() => {alert('Tour Scheduled!'); closeModal()}} className="btn-primary w-full shadow-brand-teal/20 shadow-lg">Confirm Schedule</button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Generate Agreement Modal */}
      {modalType === 'agreement' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-2xl p-8 relative shadow-2xl border border-border overflow-hidden">
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-sand text-ink-light hover:text-ink hover:bg-border transition-colors z-50"><X size={18} /></button>
            
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <div className="w-14 h-14 bg-brand-teal-pale border border-brand-teal/20 text-brand-teal rounded-2xl flex items-center justify-center mb-6"><FileText size={28} /></div>
                <h2 className="font-serif text-3xl font-bold text-ink mb-2">Digital Lease Agreement</h2>
                <p className="text-ink-light text-sm mb-6 leading-relaxed">Review the final terms agreed upon in chat. Once both parties sign, a legally binding PDF is emailed to both.</p>
                
                <div className="space-y-4 mb-6">
                  <div className="bg-sand p-4 rounded-xl border border-border text-sm flex justify-between">
                    <span className="text-ink-light font-medium">Monthly Rent</span>
                    <span className="font-bold text-ink">$900 CAD</span>
                  </div>
                  <div className="bg-sand p-4 rounded-xl border border-border text-sm flex justify-between">
                    <span className="text-ink-light font-medium">Move-in Date</span>
                    <span className="font-bold text-ink">Sept 1, 2026</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <div className="flex-1 bg-white border-2 border-border rounded-2xl p-6 mb-6 text-xs text-ink-light overflow-auto custom-scrollbar shadow-inner relative max-h-[250px]">
                  <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-white to-transparent"></div>
                  <h4 className="font-bold text-ink mb-4 text-center text-sm">RESIDENTIAL TENANCY AGREEMENT</h4>
                  <p className="mb-3">This agreement is made on May 21, 2026, between <strong>Ranjit S.</strong> (Landlord) and <strong>John Doe</strong> (Tenant).</p>
                  <p className="mb-3"><strong>1. PREMISES:</strong> The Landlord agrees to rent to the Tenant the private room located at 123 Main St, Brampton, ON.</p>
                  <p className="mb-3"><strong>2. TERM:</strong> The tenancy starts on Sept 1, 2026, on a month-to-month basis.</p>
                  <p className="mb-3"><strong>3. RENT:</strong> The Tenant will pay $900 CAD per month, due on the 1st of each month.</p>
                  <p className="mb-3"><strong>4. DEPOSIT:</strong> A security deposit of $450 CAD is required.</p>
                  <p className="mb-3">By signing below, both parties agree to these terms and the platform house rules.</p>
                </div>
                
                <label className="block text-xs font-bold text-ink-light mb-2 ml-1">Type your full legal name to electronically sign:</label>
                <div className="relative mb-6">
                  <input type="text" placeholder="John Doe" className="input-field bg-sand pl-10 font-serif text-lg font-bold" />
                  <FileText size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-lighter" />
                </div>
                <button onClick={() => {alert('Agreement Signed securely!'); closeModal()}} className="btn-primary w-full shadow-brand-teal/20 shadow-lg py-4">Sign & Generate Document</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Confirm Move-In Modal */}
      {modalType === 'movein' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative shadow-2xl border border-border overflow-hidden">
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-sand text-ink-light hover:text-ink hover:bg-border transition-colors z-50"><X size={18} /></button>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center mb-6 shadow-sm"><Key size={28} /></div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-2">Confirm Move-In</h2>
              <p className="text-ink-light text-sm mb-6">You're about to officially move into this property. This releases the first month's rent to the owner.</p>
              <div className="bg-sand p-4 rounded-xl border border-border mb-8">
                <div className="flex items-center gap-3 mb-2">
                   <CheckCircle className="text-success" size={18}/> <span className="font-bold text-ink text-sm">Keys Received</span>
                </div>
                <div className="flex items-center gap-3">
                   <CheckCircle className="text-success" size={18}/> <span className="font-bold text-ink text-sm">Property Condition Verified</span>
                </div>
              </div>
              <button onClick={() => {alert('Move-in Confirmed! Rent released.'); closeModal()}} className="btn-primary w-full shadow-brand-teal/20 shadow-lg py-3.5">Confirm Move-In</button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Leave Review Modal */}
      {modalType === 'review' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative shadow-2xl border border-border overflow-hidden">
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-sand text-ink-light hover:text-ink hover:bg-border transition-colors z-50"><X size={18} /></button>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center mb-6 shadow-sm"><Star size={28} /></div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-2">Leave a Review</h2>
              <p className="text-ink-light text-sm mb-6">Rate your experience with Ranjit S. Your review helps build trust in the community.</p>
              
              <div className="flex gap-2 justify-center mb-6">
                 {[1,2,3,4,5].map(star => <Star key={star} size={32} className="text-gold cursor-pointer hover:scale-110 transition-transform" fill="currentColor" />)}
              </div>
              
              <textarea placeholder="Write your review here..." className="w-full bg-sand border border-border rounded-xl p-4 text-sm mb-6 h-24 resize-none outline-none focus:border-brand-teal"></textarea>
              
              <button onClick={() => {alert('Review Submitted!'); closeModal()}} className="btn-primary w-full shadow-brand-teal/20 shadow-lg py-3.5">Submit Review</button>
            </div>
          </div>
        </div>
      )}
      {/* 5. Fast Track Checkout Modal */}
      {/* (Adding just one more premium modal for Fast Track since it's an important monetization flow) */}

      {modalType === 'fasttrack' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative shadow-2xl overflow-hidden border-2 border-gold/50">
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-white pointer-events-none"></div>
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-white border border-border text-ink-light hover:text-ink hover:bg-sand transition-colors z-50"><X size={18} /></button>
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-gold to-yellow-500 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-gold/30 mx-auto">
                <Zap size={32} fill="currentColor" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-ink mb-2 text-center">Fast Track Checkout</h2>
              <p className="text-ink-light text-sm mb-6 text-center">Skip the queue. Your profile will be highlighted at the top of the owner's inbox.</p>
              
              <div className="bg-white p-5 rounded-2xl border border-border shadow-sm mb-6">
                <div className="flex justify-between items-center mb-3 pb-3 border-b border-border">
                  <span className="text-ink font-bold text-sm">Fast Track Priority Fee</span>
                  <span className="font-bold text-ink">$19.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-ink-light text-xs font-bold">Total (CAD)</span>
                  <span className="font-serif font-bold text-2xl text-gold">$19.00</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="relative">
                  <CreditCard size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-lighter" />
                  <input type="text" placeholder="Card Number" className="input-field pl-12" defaultValue="**** **** **** 4242" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="MM/YY" className="input-field" defaultValue="12/28" />
                  <input type="text" placeholder="CVC" className="input-field" defaultValue="***" />
                </div>
              </div>
              
              <button onClick={() => { setIsPremium(true); alert('Payment Successful! You are now a Premium user.'); closeModal(); }} className="w-full bg-ink text-white font-bold py-4 rounded-xl hover:bg-ink-light transition-all shadow-xl shadow-ink/20 flex justify-center items-center gap-2">
                Pay $19.00 Securely
              </button>
              <div className="text-center mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-light font-medium">
                <Shield size={12} /> Protected by Stripe Bank-Grade Security
              </div>
            </div>
          </div>
        </div>
      )}
      {/* 6. Tenant Verify Modal */}
      {modalType === 'tenant_verify' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative shadow-2xl border border-border overflow-hidden">
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-sand text-ink-light hover:text-ink hover:bg-border transition-colors z-50"><X size={18} /></button>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center mb-6 shadow-sm"><Shield size={28} /></div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-2">Verify Identity</h2>
              <p className="text-ink-light text-sm mb-6">Upload a government-issued ID to prove you are a real person.</p>
              
              <label className="bg-sand border-2 border-dashed border-border-dark rounded-2xl p-6 text-center space-y-3 hover:border-brand-teal transition-colors group cursor-pointer block mb-6">
                <input type="file" className="hidden" accept="image/*,.pdf" />
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto text-ink-light group-hover:text-brand-teal shadow-sm"><FileText size={24} /></div>
                <h3 className="font-bold text-ink text-sm">Upload Government ID</h3>
                <p className="text-xs text-ink-light">Driver's License, Passport, or National ID</p>
                <span className="btn-secondary mx-auto text-xs py-1.5 px-3 mt-2 inline-block">
                  Choose File
                </span>
              </label>

              <button onClick={() => {setIsVerified(true); alert('Identity Verified successfully!'); closeModal()}} className="btn-primary w-full shadow-brand-teal/20 shadow-lg py-3.5 border-none">Submit Verification</button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Tenant Profile Modal */}
      {modalType === 'tenant_profile' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative shadow-2xl border border-border overflow-hidden">
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-sand text-ink-light hover:text-ink hover:bg-border transition-colors z-50"><X size={18} /></button>
            <div className="relative z-10">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md mx-auto mb-4">
                <img src={chats.find(c => c.id === activeChat)?.avatar} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-1 text-center">{chats.find(c => c.id === activeChat)?.name}</h2>
              <div className="flex items-center justify-center gap-2 mb-6 text-sm">
                 <span className="flex items-center gap-1 text-success font-bold"><Shield size={14}/> Verified Tenant</span>
              </div>
              
              <div className="space-y-4">
                <div className="bg-sand p-4 rounded-xl border border-border">
                  <span className="block text-xs font-bold text-ink-light uppercase tracking-wider mb-1">Occupation</span>
                  <span className="font-medium text-ink">Software Engineering Student</span>
                </div>
                <div className="bg-sand p-4 rounded-xl border border-border">
                  <span className="block text-xs font-bold text-ink-light uppercase tracking-wider mb-1">Moving From</span>
                  <span className="font-medium text-ink">New Delhi, India</span>
                </div>
                <div className="bg-sand p-4 rounded-xl border border-border">
                  <span className="block text-xs font-bold text-ink-light uppercase tracking-wider mb-1">Bio</span>
                  <span className="font-medium text-ink text-sm">Quiet, tidy, and focused on my studies. I enjoy cooking and going for runs on the weekends. Looking for a peaceful environment.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. Request Rent Modal */}
      {modalType === 'request_rent' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-[32px] w-full max-w-md p-8 relative shadow-2xl border border-border overflow-hidden">
            <button onClick={closeModal} className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-sand text-ink-light hover:text-ink hover:bg-border transition-colors z-50"><X size={18} /></button>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-brand-teal-pale text-brand-teal rounded-2xl flex items-center justify-center mb-6 shadow-sm"><DollarSign size={28} /></div>
              <h2 className="font-serif text-2xl font-bold text-ink mb-2">Request Rent</h2>
              <p className="text-ink-light text-sm mb-6">Send a secure payment request for the first month's rent or deposit.</p>
              
              <div className="bg-sand p-6 rounded-2xl border border-border mb-6">
                <label className="block text-xs font-bold text-ink-light mb-2">Amount (CAD)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-light font-bold">$</span>
                  <input type="number" defaultValue="900" className="input-field pl-8 font-serif text-xl font-bold bg-white" />
                </div>
                <label className="block text-xs font-bold text-ink-light mb-2 mt-4">Description</label>
                <input type="text" defaultValue="First month's rent - Sept 2026" className="input-field bg-white text-sm" />
              </div>
              
              <button onClick={() => {alert('Rent request sent successfully!'); closeModal()}} className="btn-primary w-full shadow-brand-teal/20 shadow-lg py-3.5 border-none">Send Payment Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
