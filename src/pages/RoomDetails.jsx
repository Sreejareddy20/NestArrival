import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockRooms } from '../data/mockRooms';
import { MapPin, ShieldCheck, Zap, Heart, Check, Info, ArrowLeft, Bot, Send, X, MessageSquare } from 'lucide-react';

export default function RoomDetails() {
  const { id } = useParams();
  const room = mockRooms.find(r => r.id === id) || mockRooms[0];
  
  const [isSaved, setIsSaved] = useState(false);
  const [isFastTracked, setIsFastTracked] = useState(false);
  const [activeTab, setActiveTab] = useState('details'); // details, ai
  
  // Chat Modal State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [ownerChatInput, setOwnerChatInput] = useState('');
  const [ownerChat, setOwnerChat] = useState([
    { role: 'owner', content: `Hi! Thanks for checking out my room. Let me know if you have any questions.` }
  ]);

  const handleSendOwnerChat = (e) => {
    e.preventDefault();
    if (!ownerChatInput.trim()) return;
    setOwnerChat(prev => [...prev, { role: 'user', content: ownerChatInput }]);
    setOwnerChatInput('');
    setTimeout(() => {
      setOwnerChat(prev => [...prev, { role: 'owner', content: "Thanks for reaching out. Are you able to provide an employment letter or proof of funds?" }]);
    }, 1500);
  };

  // AI Chat State
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', content: `Hi! I'm your AI Property Assistant. I've analyzed this ${room.type} in ${room.city}. What would you like to know?` }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { role: 'user', content: chatInput }]);
    setChatInput('');
    setTimeout(() => {
      setChatMessages(prev => [...prev, { role: 'ai', content: "Based on the listing data, the rent covers WiFi and utilities. It is a 5-minute walk to transit." }]);
    }, 1000);
  };

  const handleSuggestedQuestion = (q, answer) => {
    setChatMessages(prev => [
      ...prev,
      { role: 'user', content: q },
      { role: 'ai', content: answer }
    ]);
  };

  return (
    <div className="flex-grow bg-sand pb-24">
      {/* Top Nav */}
      <div className="bg-white border-b border-border p-4 sticky top-[68px] z-30 flex items-center justify-between shadow-sm">
        <Link to="/search" className="flex items-center text-ink-light hover:text-brand-teal transition-colors font-medium">
          <ArrowLeft size={18} className="mr-2" /> Back to Search
        </Link>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsSaved(!isSaved)}
            className="p-2.5 rounded-full border border-border bg-white hover:bg-brand-teal-pale hover:border-brand-teal transition-colors shadow-sm"
          >
            <Heart size={20} className={isSaved ? 'fill-coral text-coral' : 'text-ink-lighter'} />
          </button>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl overflow-hidden h-64 md:h-[400px]">
              <img src={room.images[0]} alt="Room main" className="w-full h-full object-cover" />
              {room.images[1] ? (
                <img src={room.images[1]} alt="Room secondary" className="w-full h-full object-cover hidden md:block" />
              ) : (
                <div className="bg-border w-full h-full hidden md:flex items-center justify-center text-ink-light">More photos coming soon</div>
              )}
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl border border-border shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-4">
                <div>
                  <h1 className="font-serif text-[32px] font-bold text-ink mb-2 leading-tight tracking-tight">{room.title}</h1>
                  <p className="text-ink-light flex items-center gap-2 font-medium">
                    <MapPin size={18} className="text-brand-teal" /> {room.city} • {room.distanceToTransit}
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <span className="text-[32px] font-serif font-bold text-ink">${room.price}</span>
                  <span className="text-ink-lighter block text-sm font-medium">/ month</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-2">
                <span className="px-3 py-1.5 bg-sand text-ink-light rounded-full text-sm font-semibold border border-border">{room.type}</span>
                <span className="px-3 py-1.5 bg-brand-teal-pale text-brand-teal border border-brand-teal/30 rounded-full text-sm font-semibold">
                  {room.availability}
                </span>
              </div>
            </div>

            {/* Owner Section */}
            <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex flex-col sm:flex-row items-center gap-6">
              <img src={room.owner.image} alt={room.owner.name} className="w-24 h-24 rounded-full object-cover border-[3px] border-sand shadow-sm" />
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-xl font-bold text-ink flex items-center justify-center sm:justify-start gap-2 mb-1">
                  {room.owner.name} {room.owner.verified && <ShieldCheck size={20} className="text-success" />}
                </h3>
                <p className="text-ink-light mb-2 font-medium text-sm">★ {room.owner.rating} ({room.owner.reviews} reviews)</p>
                <div className="text-sm text-ink-lighter flex items-center justify-center sm:justify-start gap-2">
                  Speaks: {room.languages.join(', ')}
                </div>
              </div>
              <div className="w-full sm:w-auto text-center flex flex-col items-center">
                {room.owner.isPremium && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gold-pale text-gold border border-gold/30 rounded-full text-xs font-bold mb-3 uppercase tracking-wider">
                    <Zap size={12} fill="currentColor" /> Premium
                  </span>
                )}
                <button onClick={() => setIsChatOpen(true)} className="btn-secondary py-2 px-4 text-sm w-full">
                  <MessageSquare size={16} /> Contact
                </button>
              </div>
            </div>

            {/* Details Tabs */}
            <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
              <div className="flex border-b border-border bg-sand">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`flex-1 py-4 px-4 font-semibold transition-colors border-b-[3px] ${activeTab === 'details' ? 'border-brand-teal text-brand-teal bg-white' : 'border-transparent text-ink-light hover:text-ink'}`}
                >
                  Room Details
                </button>
                <button 
                  onClick={() => setActiveTab('ai')}
                  className={`flex-1 py-4 px-4 font-semibold transition-colors border-b-[3px] flex items-center justify-center gap-2 ${activeTab === 'ai' ? 'border-[#8b5cf6] text-[#8b5cf6] bg-white' : 'border-transparent text-ink-light hover:text-ink'}`}
                >
                  <Bot size={18} /> AI Assistant
                </button>
              </div>

              {activeTab === 'details' ? (
                <div className="p-6 md:p-8 space-y-8 bg-white">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-ink mb-4">Amenities</h3>
                    <ul className="grid grid-cols-2 gap-4">
                      {room.amenities.map((amenity, i) => (
                        <li key={i} className="flex items-center gap-2 text-ink-light font-medium">
                          <Check size={18} className="text-brand-teal" /> {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="h-px bg-border"></div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-ink mb-4">House Rules</h3>
                    <ul className="grid grid-cols-2 gap-4">
                      {room.houseRules.map((rule, i) => (
                        <li key={i} className="flex items-center gap-2 text-ink-light font-medium">
                          <Info size={18} className="text-ink-lighter" /> {rule}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="h-px bg-border"></div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-ink mb-4">Location (Approximate)</h3>
                    <div className="w-full h-64 bg-sand rounded-2xl flex items-center justify-center relative overflow-hidden border border-border">
                      <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop&q=80" alt="Map" className="w-full h-full object-cover opacity-60" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/90 p-4 rounded-xl border border-border text-center shadow-lg backdrop-blur-md">
                          <MapPin className="text-brand-teal mx-auto mb-2" size={32} />
                          <p className="text-ink font-bold">Exact address provided after booking</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col h-[600px] bg-white">
                  <div className="p-4 border-b border-border flex items-center gap-3 bg-[#f5f3ff]">
                    <div className="w-10 h-10 bg-[#8b5cf6]/20 rounded-xl flex items-center justify-center text-[#8b5cf6]">
                      <Bot size={24} />
                    </div>
                    <div>
                      <h3 className="text-ink font-bold">AI Property Assistant</h3>
                      <p className="text-xs text-[#8b5cf6] font-semibold">Powered by NestArrival AI</p>
                    </div>
                  </div>
                  
                  <div className="flex-grow p-6 overflow-y-auto space-y-4 custom-scrollbar bg-sand/30">
                    {chatMessages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-[15px] ${msg.role === 'ai' ? 'bg-white text-ink border border-border rounded-tl-none' : 'bg-[#8b5cf6] text-white rounded-tr-none font-medium'}`}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-white border-t border-border">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <button 
                        onClick={() => handleSuggestedQuestion('Is the price fair?', `Yes, at $${room.price}/mo, this is exactly in line with the $${room.price - 100}-$${room.price + 200} average for ${room.type}s in ${room.city}.`)}
                        className="px-4 py-2 bg-sand hover:bg-[#8b5cf6]/10 text-xs font-bold text-ink-light hover:text-[#8b5cf6] rounded-full border border-border hover:border-[#8b5cf6]/30 transition-colors"
                      >
                        Rent Breakdown
                      </button>
                      <button 
                        onClick={() => handleSuggestedQuestion('What is nearby?', `This location is great. It is a ${room.distanceToTransit} to the nearest bus stop. Local groceries are within a 15 min walk.`)}
                        className="px-4 py-2 bg-sand hover:bg-[#8b5cf6]/10 text-xs font-bold text-ink-light hover:text-[#8b5cf6] rounded-full border border-border hover:border-[#8b5cf6]/30 transition-colors"
                      >
                        Nearby Info
                      </button>
                    </div>
                    <form onSubmit={handleSendChat} className="flex gap-2">
                      <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Ask me anything about this room..." 
                        className="input-field py-3 text-sm flex-grow"
                      />
                      <button type="submit" className="p-3 bg-[#8b5cf6] text-white rounded-xl hover:bg-[#7c3aed] transition-colors shadow-md">
                        <Send size={18} />
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Action Card */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-border shadow-sm sticky top-[92px]">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-bold text-ink mb-2 tracking-tight">Connect with Owner</h3>
                <p className="text-ink-light text-[15px]">Send your verified profile directly to {room.owner.name.split(' ')[0]}.</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="text-brand-teal mt-0.5 flex-shrink-0" size={20} />
                  <div>
                    <h4 className="text-ink font-bold text-[15px]">Secure Connection</h4>
                    <p className="text-ink-light text-sm">Your data is safe and encrypted.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-gold mt-0.5 flex-shrink-0 bg-gold-pale rounded-full p-1 border border-gold/20"><Zap size={14} fill="currentColor" /></div>
                  <div>
                    <h4 className="text-ink font-bold text-[15px]">Fast Track Priority</h4>
                    <p className="text-ink-light text-sm">Jump to the top of the owner's inbox and get seen first.</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setIsFastTracked(!isFastTracked)}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  isFastTracked 
                    ? 'bg-brand-teal-pale border-2 border-brand-teal text-brand-teal' 
                    : 'bg-brand-teal hover:bg-brand-teal-d text-white shadow-[0_8px_24px_rgba(0,155,141,0.3)] hover:-translate-y-0.5'
                }`}
              >
                {isFastTracked ? (
                  <><Check size={20} /> Added to Fast Track</>
                ) : (
                  <><Zap size={20} /> Add to Fast Track</>
                )}
              </button>

              {isFastTracked && (
                <div className="mt-4 p-3 bg-gold-pale border border-gold/30 rounded-lg text-center">
                  <p className="text-xs text-gold font-bold uppercase tracking-wider">
                    Added to Fast Track!
                  </p>
                  <p className="text-[11px] text-ink-light mt-1">Go to Dashboard to complete your $19 checkout.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Owner Chat Modal */}
      {isChatOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[24px] w-full max-w-lg overflow-hidden flex flex-col h-[600px] shadow-xl border border-border relative">
            <div className="p-4 border-b border-border flex justify-between items-center bg-sand">
              <div className="flex items-center gap-3">
                <img src={room.owner.image} alt={room.owner.name} className="w-10 h-10 rounded-full object-cover border border-border" />
                <div>
                  <h2 className="font-bold text-ink text-[15px]">{room.owner.name}</h2>
                  <p className="text-[11px] font-bold text-success uppercase tracking-wider">Online</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-ink-lighter hover:text-ink transition-colors bg-white rounded-full p-2 border border-border shadow-sm">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-auto custom-scrollbar flex-grow bg-white space-y-4">
              {ownerChat.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'owner' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl shadow-sm text-[14px] ${msg.role === 'owner' ? 'bg-sand text-ink border border-border rounded-tl-none' : 'bg-brand-teal text-white rounded-tr-none font-medium'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-sand border-t border-border">
              <form onSubmit={handleSendOwnerChat} className="flex gap-2 relative">
                <input 
                  type="text" 
                  value={ownerChatInput}
                  onChange={(e) => setOwnerChatInput(e.target.value)}
                  placeholder="Type a message..." 
                  className="w-full border-2 border-border rounded-full px-5 py-3 bg-white text-ink outline-none transition-all focus:border-brand-teal pr-12"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-brand-teal text-white rounded-full hover:bg-brand-teal-d transition-colors flex items-center justify-center">
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
