import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Map, List, Heart, Zap, ShieldCheck, X } from 'lucide-react';
import { mockRooms } from '../data/mockRooms';

export default function SearchRooms() {
  const [view, setView] = useState('list');
  const [filters, setFilters] = useState({ city: '', maxPrice: '', type: '' });
  const [savedRooms, setSavedRooms] = useState([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const filteredRooms = useMemo(() => {
    return mockRooms.filter(room => {
      if (filters.city && room.city !== filters.city) return false;
      if (filters.maxPrice && room.price > parseInt(filters.maxPrice)) return false;
      if (filters.type && room.type !== filters.type) return false;
      return true;
    });
  }, [filters]);

  const toggleSave = (e, id) => {
    e.preventDefault();
    if (savedRooms.includes(id)) {
      setSavedRooms(savedRooms.filter(r => r !== id));
    } else {
      setSavedRooms([...savedRooms, id]);
    }
  };

  const savedRoomData = mockRooms.filter(r => savedRooms.includes(r.id));

  return (
    <div className="flex flex-col flex-grow bg-sand">
      {/* Search Header */}
      <div className="bg-white border-b border-border sticky top-[68px] z-30">
        <div className="max-w-[1280px] mx-auto p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <div className="relative group">
              <select className="appearance-none bg-sand hover:bg-sand-dark transition-colors border-none py-2.5 pl-4 pr-10 rounded-full text-sm font-bold text-ink outline-none cursor-pointer" value={filters.city} onChange={e => setFilters({...filters, city: e.target.value})}>
                <option value="">Any Location</option>
                <option value="Toronto">Toronto</option>
                <option value="Brampton">Brampton</option>
                <option value="Mississauga">Mississauga</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-ink-light">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>

            <div className="relative group">
              <select className="appearance-none bg-sand hover:bg-sand-dark transition-colors border-none py-2.5 pl-4 pr-10 rounded-full text-sm font-bold text-ink outline-none cursor-pointer" value={filters.type} onChange={e => setFilters({...filters, type: e.target.value})}>
                <option value="">Any Space Type</option>
                <option value="Private room">Private room</option>
                <option value="Shared room">Shared room</option>
                <option value="Basement">Basement</option>
                <option value="Full apartment">Full apartment</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-ink-light">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>

            <div className="relative group">
              <select className="appearance-none bg-sand hover:bg-sand-dark transition-colors border-none py-2.5 pl-4 pr-10 rounded-full text-sm font-bold text-ink outline-none cursor-pointer" value={filters.maxPrice} onChange={e => setFilters({...filters, maxPrice: e.target.value})}>
                <option value="">Any Price</option>
                <option value="800">Under $800</option>
                <option value="1200">Under $1200</option>
                <option value="1500">Under $1500</option>
                <option value="2000">Under $2000</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-ink-light">
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between">
            {savedRooms.length > 0 && (
              <button 
                onClick={() => setCompareModalOpen(true)}
                className="text-brand-teal font-semibold text-sm hover:underline"
              >
                Compare ({savedRooms.length})
              </button>
            )}
            <div className="flex bg-sand p-1 rounded-lg border border-border">
              <button onClick={() => setView('list')} className={`px-3 py-1 rounded-md flex items-center gap-2 text-sm font-medium ${view === 'list' ? 'bg-white shadow-sm text-ink' : 'text-ink-light'}`}>
                <List size={16} /> List
              </button>
              <button onClick={() => setView('map')} className={`px-3 py-1 rounded-md flex items-center gap-2 text-sm font-medium ${view === 'map' ? 'bg-white shadow-sm text-ink' : 'text-ink-light'}`}>
                <Map size={16} /> Map
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-grow flex max-w-[1280px] mx-auto w-full">
        {/* Main Content */}
        <div className={`p-4 ${view === 'map' ? 'w-1/2' : 'w-full'}`}>
          <div className="mb-4 text-ink-light">
            Found {filteredRooms.length} verified rooms
          </div>
          
          <div className={`grid gap-6 ${view === 'list' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {filteredRooms.map(room => (
              <Link to={`/room/${room.id}`} key={room.id} className="card overflow-hidden group hover:-translate-y-1 transition-all">
                <div className="h-48 relative overflow-hidden">
                  <img src={room.images[0]} alt={room.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button 
                    onClick={(e) => toggleSave(e, room.id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-ink hover:text-coral transition-colors shadow-sm"
                  >
                    <Heart size={18} className={savedRooms.includes(room.id) ? 'fill-coral text-coral' : ''} />
                  </button>
                  {room.owner.isPremium && (
                    <div className="absolute top-3 left-3 bg-gold text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide flex items-center gap-1 shadow-md">
                      <Zap size={12} fill="currentColor" /> Premium
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-ink text-lg truncate pr-2">{room.title}</h3>
                    <div className="text-right flex-shrink-0">
                      <div className="font-bold text-ink text-lg">${room.price}</div>
                      <div className="text-[10px] text-ink-lighter uppercase">/ month</div>
                    </div>
                  </div>
                  <p className="text-sm text-ink-light mb-3">{room.city} • {room.type}</p>
                  
                  <div className="flex items-center justify-between border-t border-border pt-3 mt-2">
                    <div className="flex items-center gap-2">
                      <img src={room.owner.image} alt={room.owner.name} className="w-6 h-6 rounded-full object-cover" />
                      <span className="text-xs text-ink-light">{room.owner.name.split(' ')[0]}</span>
                      {room.owner.verified && <ShieldCheck size={14} className="text-success" />}
                    </div>
                    <span className="text-xs font-semibold text-brand-teal bg-brand-teal-pale px-2 py-1 rounded-full">
                      {room.availability}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Map View Placeholder */}
        {view === 'map' && (
          <div className="w-1/2 p-4 sticky top-[132px] h-[calc(100vh-132px)]">
            <div className="w-full h-full bg-border rounded-3xl flex items-center justify-center relative overflow-hidden border border-border-dark shadow-inner">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=1200&fit=crop&q=80" alt="Map" className="w-full h-full object-cover opacity-90 scale-110" />
              
              {/* Mock Map Pins */}
              {filteredRooms.map((room, index) => {
                // Generate consistent mock positions based on index so they stay in place
                const topPos = 20 + ((index * 23) % 60);
                const leftPos = 15 + ((index * 37) % 70);
                
                return (
                  <div key={`pin-${room.id}`} className="absolute group" style={{ top: `${topPos}%`, left: `${leftPos}%` }}>
                    <div className="bg-white text-ink font-bold text-sm px-3 py-1.5 rounded-full shadow-lg border border-border group-hover:scale-110 group-hover:bg-ink group-hover:text-white transition-all cursor-pointer">
                      ${room.price}
                    </div>
                  </div>
                );
              })}

              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl shadow-sm border border-border flex items-center gap-2">
                <Map size={16} className="text-brand-teal" />
                <span className="text-xs font-bold text-ink">Interactive Map Demo</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Compare Rooms Modal */}
      {compareModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[24px] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-xl border border-border relative">
            <div className="p-6 border-b border-border flex justify-between items-center bg-sand">
              <h2 className="font-serif text-2xl font-semibold text-ink">Compare Saved Rooms</h2>
              <button onClick={() => setCompareModalOpen(false)} className="text-ink-lighter hover:text-ink transition-colors bg-white rounded-full p-2 border border-border shadow-sm">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-auto custom-scrollbar flex-grow bg-white">
              {savedRoomData.length === 0 ? (
                <div className="text-center py-12 text-ink-light">
                  You haven't saved any rooms to compare yet.
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {savedRoomData.map(room => (
                    <div key={room.id} className="border border-border rounded-xl p-4 flex flex-col h-full bg-sand">
                      <img src={room.images[0]} alt="Room" className="w-full h-32 object-cover rounded-lg mb-3" />
                      <div className="font-bold text-ink mb-1 text-lg">${room.price}/mo</div>
                      <div className="font-semibold text-sm text-ink-light mb-4">{room.type} in {room.city}</div>
                      
                      <div className="flex-grow space-y-3 text-sm">
                        <div className="border-b border-border pb-2">
                          <span className="text-ink-lighter block text-xs">Distance</span>
                          <span className="text-ink font-medium">{room.distanceToTransit}</span>
                        </div>
                        <div className="border-b border-border pb-2">
                          <span className="text-ink-lighter block text-xs">Owner</span>
                          <span className="text-ink font-medium flex items-center gap-1">
                            {room.owner.name} {room.owner.verified && <ShieldCheck size={14} className="text-success" />}
                          </span>
                        </div>
                        <div className="border-b border-border pb-2">
                          <span className="text-ink-lighter block text-xs">House Rules</span>
                          <span className="text-ink font-medium">{room.houseRules[0]}</span>
                        </div>
                      </div>
                      
                      <Link to={`/room/${room.id}`} className="mt-4 btn-primary py-2 text-sm w-full">
                        View Details
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
