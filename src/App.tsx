import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ChevronRight, 
  ChevronLeft,
  Star, 
  MapPin, 
  Hotel as HotelIcon, 
  Camera, 
  Utensils,
  Search,
  Globe,
  Wand2,
  Sparkles,
  Loader2,
  User,
  Bookmark,
  Wind,
  MessageCircle,
  Send
} from 'lucide-react';
import { COUNTRIES, STATES, CITIES, VENUES } from './data';
import { Country, State, City, Venue } from './types';
import { fetchAIDiscovery, generateItinerary, generateItineraryStream, ItineraryOptions, fetchExploreHotels } from './services/aiService';
import { AstralGlobe } from './components/AstralGlobe';
import { AmbientSoundscape } from './components/AmbientSoundscape';
import { useAuth } from './components/FirebaseProvider';
import { GrimoireView } from './components/GrimoireView';
import { collection, addDoc } from 'firebase/firestore';
import { db } from './lib/firebase';
import { handleFirestoreError, OperationType } from './lib/firebaseUtils';
import Markdown from 'react-markdown';
import { APIProvider, Map, Marker, InfoWindow } from '@vis.gl/react-google-maps';

const springTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 1,
};

type ViewType = 'discovery' | 'states' | 'cities' | 'venues' | 'itinerary';

const CelestialAtmosphere = React.memo(({ mood }: { mood: string }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {/* Gentle Snowfall / Crystalline Drifts */}
      {(mood === 'Serene' || mood === 'Heritage') && (
        <div className="absolute inset-0">
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div 
              key={i}
              initial={{ 
                x: `${Math.random() * 100}%`, 
                y: -20, 
                opacity: 0,
                scale: 0.2 + Math.random() * 0.5 
              }}
              animate={{ 
                y: '110vh',
                x: `${(Math.random() * 100) + (Math.random() * 10 - 5)}%`,
                opacity: [0, 0.4, 0.4, 0]
              }}
              transition={{ 
                duration: 10 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 20,
                ease: "linear"
              }}
              className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
            />
          ))}
        </div>
      )}

      {/* God Rays / Sun Beams */}
      {(mood === 'Serene' || mood === 'Modern' || mood === 'All') && (
        <div className="absolute inset-0">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-gradient-to-r from-transparent via-brand-accent/5 to-transparent rotate-[35deg] blur-[80px]"
          />
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.05, 0.2, 0.05] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -top-[30%] left-[30%] w-[40%] h-[150%] bg-gradient-to-r from-transparent via-brand-accent/3 to-transparent rotate-[25deg] blur-[100px]"
          />
        </div>
      )}

      {/* Aurora / Magic Curtains */}
      {(mood === 'Vibrant' || mood === 'Majestic') && (
        <div className="absolute inset-x-0 bottom-0 h-[60%]">
          <motion.div 
            animate={{ 
              x: ['-20%', '20%', '-20%'],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-t from-brand-magic/10 via-brand-sepia/5 to-transparent blur-[120px]"
          />
        </div>
      )}
    </div>
  );
});

const MysticMist = React.memo(() => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-2] overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-brand-sepia/20 rounded-full blur-[120px] animate-mystic-swirl" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-sepia/15 rounded-full blur-[100px] animate-mystic-swirl" style={{ animationDuration: '40s', animationDelay: '-5s' }} />
      <div className="absolute top-[30%] left-[20%] w-[40%] h-[40%] bg-brand-magic/5 rounded-full blur-[80px] animate-mystic-swirl" style={{ animationDuration: '35s', animationDelay: '-10s' }} />
    </div>
  );
});

const WandBackground = React.memo(() => {
  const wands = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 95}%`,
    top: `${Math.random() * 95}%`,
    rotation: Math.random() * 360,
    duration: 15 + Math.random() * 15,
    delay: i * 2
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
      {wands.map((w) => (
        <motion.div
          key={w.id}
          initial={{ opacity: 0, rotate: w.rotation, scale: 0.5 }}
          animate={{ 
            opacity: [0, 1, 0],
            rotate: [w.rotation, w.rotation + 45],
            y: [0, -80, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: w.duration,
            repeat: Infinity,
            delay: w.delay,
            ease: "easeInOut"
          }}
          className="absolute text-brand-accent/90 will-change-transform filter drop-shadow-[0_0_20px_rgba(229,192,94,0.6)]"
          style={{
            left: w.left,
            top: w.top,
          }}
        >
          <div className="relative">
            <Wand2 size={120} strokeWidth={0.5} />
            <motion.div 
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.4, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-6 -right-6"
            >
              <Sparkles size={40} className="text-brand-glow animate-sparkle" />
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
});

const ParticleBackground = React.memo(() => {
  const particles = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: 20 + Math.random() * 20,
    delay: Math.random() * 10,
    size: 2 + Math.random() * 3
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.8, 0],
            y: [0, -300],
            scale: [0, 2, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut"
          }}
          className="absolute rounded-full bg-brand-accent/60 blur-[1px] will-change-transform shadow-[0_0_10px_rgba(229,192,94,0.8)]"
          style={{
            left: p.left,
            bottom: '5%',
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  );
});

const ImageGallery = ({ images, name }: { images: string[], name: string }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const width = scrollRef.current.offsetWidth;
      setActiveIdx(Math.round(scrollLeft / width));
    }
  };

  return (
    <div className="relative group">
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory rounded-[1.5rem]"
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-full aspect-square snap-start">
            <img 
              src={img} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              alt={`${name} ${i}`} 
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>
      
      {/* Indicator Dots */}
      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${activeIdx === i ? 'w-6 bg-brand-accent shadow-[0_0_8px_var(--color-brand-accent)]' : 'w-1.5 bg-white/40'}`}
            />
          ))}
        </div>
      )}

      {/* Navigation Hints */}
      {images.length > 1 && (
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white/60">
            <ChevronLeft size={16} />
          </div>
          <div className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white/60">
             <ChevronRight size={16} />
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const { user, signIn, logout } = useAuth();
  const [view, setView] = useState<ViewType>('discovery');
  const [activeTab, setActiveTab] = useState<'discover' | 'map' | 'odyssey' | 'saved'>('discover');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [activeMood, setActiveMood] = useState<string>('All');
  
  // AI States
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isExploring, setIsExploring] = useState(false);
  const [itinerary, setItinerary] = useState<string | null>(null);
  const [isPlanning, setIsPlanning] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [itineraryOptions, setItineraryOptions] = useState<ItineraryOptions>({
    location: '',
    mood: 'Majestic',
    budget: 'Moderate',
    duration: 3,
    preferences: ['Hidden Gems', 'Culture'],
    companions: 'Solitary'
  });
  const [showMap, setShowMap] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [userInput, setUserInput] = useState('');
  const [aiData, setAiData] = useState<{
    states?: State[];
    cities?: City[];
    venues?: Venue[];
    countries?: Country[];
  }>({});
  const [venuesInCity, setVenuesInCity] = useState<Venue[]>([]);

  const continents = ['Asia', 'Europe', 'Americas', 'Africa'];

  const statesInCountry = useMemo(() => {
    if (aiData.states) return aiData.states;
    return selectedCountry ? STATES.filter(s => s.countryId === selectedCountry.id) : [];
  }, [selectedCountry, aiData.states]);

  const citiesInState = useMemo(() => {
    if (aiData.cities) return aiData.cities;
    return selectedState ? CITIES.filter(c => c.stateId === selectedState.id) : [];
  }, [selectedState, aiData.cities]);

  // Sync venues when city changes or AI data comes in
  useEffect(() => {
    const staticVenues = selectedCity ? VENUES.filter(v => v.cityId === selectedCity.id) : [];
    const aiVenues = aiData.venues || [];
    
    // Merge unique by ID
    const merged = [...staticVenues];
    const seen = new Set(merged.map(v => v.id));
    
    aiVenues.forEach(v => {
      if (!seen.has(v.id)) {
        merged.push(v);
        seen.add(v.id);
      }
    });
    
    setVenuesInCity(merged);
  }, [selectedCity, aiData.venues]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, selectedCountry, selectedState, selectedCity, activeTab]);

  const handleExploreHotels = async () => {
    if (!selectedCity) return;
    setIsExploring(true);
    try {
      const moreHotels = await fetchExploreHotels(selectedCity.name);
      setVenuesInCity(prev => {
        const merged = [...prev];
        const seen = new Set(merged.map(v => v.id));
        moreHotels.forEach(v => {
          if (!seen.has(v.id)) {
            merged.push(v);
            seen.add(v.id);
          }
        });
        return merged;
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsExploring(false);
    }
  };

  const handleBack = useCallback(() => {
    if (view === 'itinerary') {
      setView('venues');
      setItinerary(null);
    } else if (view === 'states') {
      setView('discovery');
      setSelectedCountry(null);
      setAiData({});
    } else if (view === 'cities') {
      setView('states');
      setSelectedState(null);
    } else if (view === 'venues') {
      setView('cities');
      setSelectedCity(null);
    }
  }, [view]);

  const selectCountry = useCallback((c: Country) => {
    setSelectedCountry(c);
    setView('states');
  }, []);

  const selectState = useCallback((s: State) => {
    setSelectedState(s);
    setView('cities');
  }, []);

  const selectCity = useCallback((ct: City) => {
    setSelectedCity(ct);
    setView('venues');
  }, []);

  const handlePlanItinerary = async () => {
    if (!selectedCity) return;
    setItineraryOptions(prev => ({ ...prev, location: selectedCity.name }));
    setShowOptions(true);
  };

  const startOdyssey = async (options: ItineraryOptions) => {
    setShowOptions(false);
    setActiveTab('odyssey');
    setChatMessages([]);
    setIsPlanning(true);
    
    const initialPrompt = `I am planning a ${options.duration}-day odyssey to ${options.location}. 
    My mood is ${options.mood}, budget is ${options.budget}, and I'm interested in ${options.preferences?.join(', ')}. 
    I am traveling with ${options.companions}.`;

    const msgsWithUser = [{ role: 'user' as const, content: initialPrompt }];
    setChatMessages(msgsWithUser);

    try {
      let fullText = '';
      const stream = generateItineraryStream(options);
      for await (const chunk of stream) {
        fullText += chunk;
        setChatMessages([...msgsWithUser, { role: 'ai' as const, content: fullText }]);
      }
    } catch (error) {
      console.error("Planning failed:", error);
    } finally {
      setIsPlanning(false);
    }
  };

  const handleAISearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    try {
      const result = await fetchAIDiscovery(searchQuery);
      if (result.type === 'countries' && result.countries) {
        setAiData({ countries: result.countries });
        setView('discovery');
      } else if (result.type === 'states' && result.states) {
        setAiData({ states: result.states });
        setSelectedCountry({ id: 'ai-country', name: searchQuery, image: result.states[0].image, continent: 'Discovery' });
        setView('states');
      } else if (result.type === 'cities' && result.cities) {
        setAiData({ cities: result.cities });
        setSelectedState({ id: 'ai-state', name: searchQuery, image: result.cities[0].image, countryId: 'ai-country' });
        setView('cities');
      } else if (result.type === 'venues' && result.venues) {
        setAiData({ venues: result.venues });
        setSelectedCity({ id: 'ai-city', name: searchQuery, image: result.venues[0].image, stateId: 'ai-state' });
        setView('venues');
      }
    } catch (error) {
      console.error("AI Discovery failed:", error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <APIProvider apiKey={(import.meta as any).env.VITE_GOOGLE_MAPS_API_KEY || ''}>
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2.5, ease: "easeInOut" }}
      className="min-h-screen bg-brand-bg text-brand-text font-serif selection:bg-brand-accent/20 overflow-x-hidden relative"
    >
      <AstralGlobe />
      <CelestialAtmosphere mood={activeMood} />
      <MysticMist />
      <ParticleBackground />
      <WandBackground />
      {/* Dynamic Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 px-6 flex items-center justify-between border-b border-brand-accent/20 backdrop-blur-3xl bg-brand-bg/40">
        <div className="flex items-center gap-4">
          {view !== 'discovery' && (
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={handleBack}
              className="w-10 h-10 rounded-full border border-brand-accent/40 flex items-center justify-center transition-transform active:scale-90 bg-brand-surface/40"
            >
              <ArrowLeft size={16} className="text-brand-accent" />
            </motion.button>
          )}
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-brand-accent/60 font-sans luxor-text">
              {view === 'discovery' ? 'World Discovery' : selectedCountry?.name}
            </span>
            <span className="text-base italic font-light tracking-tight text-brand-text/90">
              {view === 'discovery' && 'Imperial Collection'}
              {view === 'states' && 'Provinces'}
              {view === 'cities' && selectedState?.name}
              {view === 'venues' && selectedCity?.name}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-6">
           <AmbientSoundscape />
           <div className="flex gap-4 items-center">
              {isSearching ? <Loader2 className="animate-spin text-brand-accent" size={18} /> : null}
              {user ? (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setActiveTab('saved')}
                  className="w-10 h-10 rounded-full border-2 border-brand-accent shadow-[0_0_15px_rgba(229,192,94,0.3)] overflow-hidden"
                >
                  <img src={user.photoURL || ''} alt="" className="w-full h-full object-cover" />
                </motion.button>
              ) : (
                <button 
                  onClick={signIn}
                  className="text-brand-accent/60 hover:text-brand-accent transition-colors luxor-text"
                >
                  <User size={20} />
                </button>
              )}
           </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-32 px-6 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {showOptions && (
            <PreferenceModal 
              options={itineraryOptions} 
              setOptions={setItineraryOptions} 
              onConfirm={startOdyssey}
              onClose={() => setShowOptions(false)}
            />
          )}
          {activeTab === 'map' ? (
            <MapOverlay 
              venues={venuesInCity.length > 0 ? venuesInCity : (aiData.venues || VENUES)} 
              onClose={() => setActiveTab('discover')} 
            />
          ) : activeTab === 'odyssey' ? (
             <OdysseyAssistant 
               messages={chatMessages}
               onSend={async (msg) => {
                  const newMsgs = [...chatMessages, { role: 'user' as const, content: msg }];
                  setChatMessages(newMsgs);
                  setIsPlanning(true);
                  try {
                    let fullText = '';
                    const stream = generateItineraryStream(msg);
                    for await (const chunk of stream) {
                      fullText += chunk;
                      setChatMessages([...newMsgs, { role: 'ai' as const, content: fullText }]);
                    }
                  } catch (e) {
                    console.error(e);
                  } finally {
                    setIsPlanning(false);
                  }
               }}
               isLoading={isPlanning}
               onSave={async (content) => {
                 if (!user) { signIn(); return; }
                 const path = `users/${user.uid}/saved_itineraries`;
                 try {
                   await addDoc(collection(db, path), {
                     uid: user.uid,
                     city: selectedCity?.name || 'Magical Realm',
                     content,
                     createdAt: new Date().toISOString()
                   });
                   alert('Odyssey sealed in your Grimoire!');
                 } catch (e) {
                   handleFirestoreError(e, OperationType.CREATE, path);
                 }
               }}
             />
          ) : activeTab === 'saved' ? (
             <GrimoireView />
          ) : (
            <>
          {view === 'discovery' && (
            <DiscoveryView 
              continents={continents} 
              countries={aiData.countries || COUNTRIES}
              onSelect={selectCountry}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={handleAISearch}
              isSearching={isSearching}
              activeMood={activeMood}
              setActiveMood={setActiveMood}
            />
          )}

          {view === 'states' && (
            <SelectionList 
              items={statesInCountry}
              onSelect={selectState}
              label="Wander through State"
            />
          )}

          {view === 'cities' && (
            <SelectionList 
              items={citiesInState}
              onSelect={selectCity}
              label="Explore Cities"
            />
          )}

          {view === 'venues' && (
            <VenuesView 
              city={selectedCity!}
              venues={venuesInCity}
              onPlan={handlePlanItinerary}
              onExplore={handleExploreHotels}
              isExploring={isExploring}
              activeMood={activeMood}
              setActiveMood={setActiveMood}
            />
          )}

          {view === 'itinerary' && (
            <OdysseyAssistant 
               messages={chatMessages}
               onSend={async (msg) => {
                  const newMsgs = [...chatMessages, { role: 'user' as const, content: msg }];
                  setChatMessages(newMsgs);
                  setIsPlanning(true);
                  try {
                    let fullText = '';
                    const stream = generateItineraryStream(msg);
                    for await (const chunk of stream) {
                      fullText += chunk;
                      setChatMessages([...newMsgs, { role: 'ai' as const, content: fullText }]);
                    }
                  } catch (e) {
                    console.error(e);
                  } finally {
                    setIsPlanning(false);
                  }
               }}
               isLoading={isPlanning}
               onSave={async (content) => {
                 if (!user) { signIn(); return; }
                 const path = `users/${user.uid}/saved_itineraries`;
                 try {
                   await addDoc(collection(db, path), {
                     uid: user.uid,
                     city: selectedCity?.name || 'Magical Realm',
                     content,
                     createdAt: new Date().toISOString()
                   });
                   alert('Odyssey sealed in your Grimoire!');
                 } catch (e) {
                   handleFirestoreError(e, OperationType.CREATE, path);
                 }
               }}
             />
          )}
          </>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-[100]">
        <div className="h-20 parchment flex items-center justify-around rounded-[2.5rem] border border-brand-accent/20 shadow-2xl px-4 magical-glow relative overflow-hidden group">
          <div className="absolute inset-0 bg-brand-bg/40 backdrop-blur-xl" />
          
          <button 
            onClick={() => { setActiveTab('discover'); setView('discovery'); }}
            className={`relative z-10 flex flex-col items-center gap-1.5 transition-all ${activeTab === 'discover' ? 'text-brand-accent' : 'text-brand-muted'}`}
          >
            <motion.div whileHover={{ rotate: 15 }} whileTap={{ scale: 0.8 }}>
              <Globe size={24} className={activeTab === 'discover' ? 'animate-sparkle drop-shadow-[0_0_8px_var(--color-brand-accent)]' : ''} />
            </motion.div>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] font-display">Divination</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('map')}
            className={`relative z-10 flex flex-col items-center gap-1.5 transition-all ${activeTab === 'map' ? 'text-brand-accent' : 'text-brand-muted'}`}
          >
            <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.8 }}>
              <MapPin size={24} className={activeTab === 'map' ? 'animate-sparkle drop-shadow-[0_0_8px_var(--color-brand-accent)]' : ''} />
            </motion.div>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] font-display">Cartography</span>
          </button>

          <button 
            onClick={() => setActiveTab('odyssey')}
            className={`relative z-10 flex flex-col items-center gap-1.5 transition-all ${activeTab === 'odyssey' ? 'text-brand-accent' : 'text-brand-muted'}`}
          >
            <motion.div whileHover={{ y: -5 }} whileTap={{ scale: 0.8 }}>
              <Wind size={24} className={activeTab === 'odyssey' ? 'animate-sparkle drop-shadow-[0_0_8px_var(--color-brand-accent)]' : ''} />
            </motion.div>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] font-display">Odyssey</span>
          </button>

          <button 
            onClick={() => setActiveTab('saved')}
            className={`relative z-10 flex flex-col items-center gap-1.5 transition-all ${activeTab === 'saved' ? 'text-brand-accent' : 'text-brand-muted'}`}
          >
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.8 }}>
              <Bookmark size={24} className={activeTab === 'saved' ? 'animate-sparkle drop-shadow-[0_0_8px_var(--color-brand-accent)]' : ''} />
            </motion.div>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] font-display">Grimoire</span>
          </button>
        </div>
      </nav>
    </motion.div>
    </APIProvider>
  );
}

const DiscoveryView = React.memo(({ 
  continents, 
  countries, 
  onSelect,
  searchQuery,
  setSearchQuery,
  onSearch,
  isSearching,
  activeMood,
  setActiveMood
}: { 
  continents: string[], 
  countries: Country[], 
  onSelect: (c: Country) => void,
  searchQuery: string,
  setSearchQuery: (s: string) => void,
  onSearch: (e: React.FormEvent) => void,
  isSearching: boolean,
  activeMood: string,
  setActiveMood: (m: string) => void
}) => {
  const dailyPick = useMemo(() => countries[Math.floor(Math.random() * countries.length)], [countries]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-16"
    >
      <div className="space-y-8 relative">
        <h1 className="text-5xl font-display leading-[1.1] tracking-tight luxor-text animate-float">Discover Potter <br /><span className="text-brand-magic italic">Imperial Edition.</span></h1>
        
        <form onSubmit={onSearch} className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl">
          <div className="absolute inset-0 bg-brand-accent/10 animate-pulse-glow pointer-events-none" />
          <input 
            id="ai-search"
            type="text" 
            placeholder="Cast your search spell..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-20 bg-brand-surface parchment border border-brand-accent/30 rounded-[2.5rem] px-10 pr-20 text-lg font-serif focus:outline-none focus:border-brand-accent transition-all placeholder:text-brand-muted relative z-10 text-brand-text"
          />
          <button 
            type="submit" 
            disabled={isSearching}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-brand-accent hover:scale-125 active:scale-95 transition-transform disabled:opacity-50 z-20"
          >
            {isSearching ? <Loader2 className="animate-spin" size={28} /> : <Sparkles className="animate-sparkle" size={28} />}
          </button>
        </form>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => {
          const curated = document.getElementById('curated-section');
          if (curated) curated.scrollIntoView({ behavior: 'smooth' });
        }}
        className="flex flex-col items-center gap-2 cursor-pointer opacity-40 hover:opacity-100 transition-opacity"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] font-sans">Scroll to Discover</span>
        <ChevronRight className="rotate-90 text-brand-accent" size={16} />
      </motion.div>

      {/* Moods / Categories */}
      <section id="curated-section" className="space-y-6">
        <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase font-sans luxor-text">Curated Experiences</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {['Serene', 'Vibrant', 'Majestic', 'Heritage', 'Escape', 'Modern'].map((mood) => (
            <button 
              key={mood}
              onClick={() => { 
                setActiveMood(mood);
                setSearchQuery(mood); 
                onSearch({ preventDefault: () => {} } as any); 
              }}
              className={`px-8 py-5 bg-brand-surface parchment border rounded-2xl whitespace-nowrap text-sm font-bold font-display hover:scale-105 active:scale-95 transition-all flex flex-col items-start gap-3 min-w-[140px] group magic-glow-pulse ${activeMood === mood ? 'border-brand-accent shadow-[0_0_15px_var(--color-brand-accent)]' : 'border-brand-accent/10'}`}
            >
              <div className="w-12 h-12 bg-brand-accent/10 rounded-full flex items-center justify-center group-hover:bg-brand-accent/20 transition-colors">
                 <Sparkles size={20} className="text-brand-accent animate-sparkle" />
              </div>
              <span className="text-brand-accent/80 group-hover:text-brand-accent transition-colors">{mood}</span>
            </button>
          ))}
        </div>
      </section>

      {dailyPick && (
        <section className="space-y-6">
          <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase font-sans luxor-text">Daily Inspiration</h2>
          <motion.div 
            initial={{ opacity: 0, rotateX: 45 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            onClick={() => onSelect(dailyPick)}
            className="relative aspect-[16/10] px-1 group cursor-pointer shadow-2xl parchment luxor-card"
          >
             <img src={dailyPick.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-50 group-hover:brightness-75" referrerPolicy="no-referrer" />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent p-10 flex flex-col justify-end">
                <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest mb-1 flex items-center gap-2">
                  <Sparkles size={12} className="animate-sparkle" />
                  Diviner's Choice
                </span>
                <h3 className="text-4xl font-display font-bold leading-tight group-hover:text-brand-accent transition-colors">{dailyPick.name}</h3>
                <p className="text-sm italic text-brand-text/60 font-serif mt-2 line-clamp-2">A destination etched in the ancient scrolls of time.</p>
             </div>
          </motion.div>
        </section>
      )}
      
      {/* Credits */}
      <footer className="pt-12 pb-8 text-center">
        <p className="text-[10px] font-display uppercase tracking-[0.4em] text-brand-accent/30">
          Crafted by <span className="text-brand-accent/60">Kartike Dhamija</span>
        </p>
      </footer>
      
      {continents.map((continent) => {
        const filtered = countries.filter(c => c.continent === continent);
        if (filtered.length === 0) return null;
        
        return (
          <section key={continent} className="space-y-10">
            <div className="flex items-center gap-6">
              <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase font-sans luxor-text">{continent}</h2>
              <div className="h-[1px] flex-1 bg-white/5" />
            </div>
            <div className="grid grid-cols-1 gap-8">
              {filtered.map((country, idx) => (
                <motion.div
                  key={country.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => onSelect(country)}
                  className="group cursor-pointer relative aspect-[4/3] luxor-card border-none"
                >
                  <img src={country.image} className="absolute inset-0 w-full h-full object-cover filter brightness-[0.6] group-hover:brightness-90 transition-all duration-1000 group-hover:scale-110" alt={country.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-8 flex flex-col justify-end">
                     <span className="text-[10px] text-brand-accent font-bold tracking-[0.3em] uppercase mb-2">Explore</span>
                     <h3 className="text-4xl font-display font-medium">{country.name}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )
      })}
    </motion.div>
  );
});

const SelectionList = React.memo(({ 
  items, 
  onSelect, 
  label 
}: { 
  items: any[], 
  onSelect: (i: any) => void, 
  label: string 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-10"
    >
      <div className="space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent/40 font-sans">{label}</span>
        <h2 className="text-4xl font-display font-medium tracking-tight">Select Region</h2>
      </div>
      
      <div className="space-y-4">
        {items.length > 0 ? items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => onSelect(item)}
            className="flex items-center gap-6 group cursor-pointer luxor-card p-6"
          >
            <div className="w-20 h-20 shrink-0 border border-brand-accent/20 rounded-2xl overflow-hidden shadow-2xl">
              <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100" alt={item.name} />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-display tracking-wide text-brand-accent/80 group-hover:text-brand-accent transition-colors">{item.name}</h2>
              <p className="text-[10px] text-brand-magic uppercase tracking-widest mt-2 font-serif font-bold">Unveil Scene</p>
            </div>
            <ChevronRight size={18} className="text-brand-accent/20 group-hover:translate-x-2 transition-transform" />
          </motion.div>
        )) : (
          <div className="py-20 text-center opacity-20 italic">No regions found in this wander...</div>
        )}
      </div>
    </motion.div>
  );
});

const VenuesView = React.memo(({ city, venues, onPlan, onExplore, isExploring, activeMood, setActiveMood }: { city: City, venues: Venue[], onPlan: () => void, onExplore: () => void, isExploring?: boolean, activeMood: string, setActiveMood: (m: string) => void }) => {
  const [activePrice, setActivePrice] = useState<number | 'All'>('All');

  const moods = useMemo(() => {
    const s = new Set<string>();
    venues.forEach(v => v.moods?.forEach(m => s.add(m)));
    return ['All', ...Array.from(s)];
  }, [venues]);

  const filteredVenues = useMemo(() => {
    return venues.filter(v => {
      const moodMatch = activeMood === 'All' || v.moods?.includes(activeMood);
      const priceMatch = activePrice === 'All' || v.priceLevel === activePrice;
      return moodMatch && priceMatch;
    });
  }, [venues, activeMood, activePrice]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-12"
    >
      <div className="aspect-[21/9] rounded-[2.5rem] overflow-hidden border border-white/5 relative">
        <img src={city.image} className="w-full h-full object-cover brightness-50" />
        <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-4xl font-display font-bold luxor-text">{city.name}</h2>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
           <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] font-sans luxor-text">Mood & Vibe</h3>
              <button 
                onClick={() => { setActiveMood('All'); setActivePrice('All'); }}
                className="text-[9px] font-bold text-brand-accent/60 font-sans"
              >RESET</button>
           </div>
           <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
             {moods.map((m) => (
                <button
                  key={m}
                  onClick={() => setActiveMood(m)}
                  className={`px-6 py-3 rounded-full text-[10px] font-bold whitespace-nowrap transition-all border ${activeMood === m ? 'bg-brand-accent text-brand-bg border-brand-accent' : 'bg-brand-surface text-brand-text border-white/10'}`}
                >
                  {m}
                </button>
             ))}
           </div>
        </div>

        <div className="space-y-4">
           <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] font-sans luxor-text">Price Range</h3>
           <div className="flex gap-2">
             {[1, 2, 3, 4].map((p) => (
                <button
                  key={p}
                  onClick={() => setActivePrice(p)}
                  className={`flex-1 py-3 rounded-2xl text-[10px] font-bold transition-all border ${activePrice === p ? 'bg-brand-accent text-brand-bg border-brand-accent' : 'bg-brand-surface text-brand-text border-white/10'}`}
                >
                  {'$'.repeat(p)}
                </button>
             ))}
           </div>
        </div>
      </div>

      <div className="space-y-16 pb-24">
        {filteredVenues.length > 0 ? filteredVenues.map((venue, idx) => (
          <motion.div
            key={venue.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="group luxor-card p-6"
          >
            <div className="relative mb-6 overflow-hidden rounded-[1.5rem] border border-white/5 bg-brand-muted/10">
              <ImageGallery 
                images={venue.gallery && venue.gallery.length > 0 ? [venue.image, ...venue.gallery] : [venue.image]} 
                name={venue.name} 
              />
              
              <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-xl px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/10 z-10">
                <Star size={10} className="fill-brand-accent text-brand-accent" />
                <span className="text-[10px] font-bold text-white">{venue.rating}</span>
              </div>
            </div>
            <div className="space-y-4">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 opacity-40">
                     {venue.category === 'Hotel' && <HotelIcon size={12} />}
                     {venue.category === 'Sight' && <Camera size={12} />}
                     {venue.category === 'Restaurant' && <Utensils size={12} />}
                     <span className="text-[9px] font-bold tracking-[0.2em] uppercase font-sans">{venue.category}</span>
                  </div>
                  <p className="text-xs font-bold text-brand-accent">{venue.price || 'Entry'}</p>
               </div>
               <h3 className="text-3xl font-display font-medium tracking-tight">{venue.name}</h3>
               <p className="text-sm text-brand-muted font-sans leading-relaxed line-clamp-2">
                 {venue.description}
               </p>
               {venue.moods && (
                 <div className="flex gap-2 flex-wrap">
                   {venue.moods.map(m => (
                     <span key={m} className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-bold opacity-60 uppercase tracking-tighter">{m}</span>
                   ))}
                   {venue.sustainabilityScore && (
                     <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[9px] font-bold uppercase tracking-tighter">Eco-Certified {venue.sustainabilityScore}/10</span>
                   )}
                 </div>
               )}
            </div>
          </motion.div>
        )) : (
          <div className="py-20 text-center text-brand-muted italic font-sans">No matching scenes found for this vibe...</div>
        )}
      </div>
      
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg p-6 z-[60] bg-gradient-to-t from-brand-bg to-transparent flex gap-4">
        <button 
          onClick={onPlan}
          className="flex-1 h-18 luxor-button text-brand-bg rounded-[1.5rem] text-[11px] font-bold tracking-[0.4em] uppercase transition-all active:scale-[0.98] shadow-2xl flex items-center justify-center gap-2">
          Itinerary <Wind size={14} />
        </button>
        <button 
          onClick={onExplore}
          disabled={isExploring}
          className="flex-1 h-18 bg-brand-surface border-2 border-brand-accent text-brand-accent rounded-[1.5rem] text-[11px] font-bold tracking-[0.4em] uppercase transition-all active:scale-[0.98] shadow-2xl flex items-center justify-center gap-2 overflow-hidden relative group">
          {isExploring ? (
            <div className="flex items-center gap-2 scale-110">
              <Loader2 size={14} className="animate-spin" />
              <span className="luxor-text">Seeking...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 group-hover:scale-110 transition-transform">
              <Sparkles size={14} />
              <span className="luxor-text">Deep Search</span>
            </div>
          )}
        </button>
      </div>
    </motion.div>
  );
});

const OdysseyAssistant = React.memo(({ messages, onSend, isLoading, onSave }: { messages: { role: 'user' | 'ai', content: string }[], onSend: (m: string) => void, isLoading: boolean, onSave?: (c: string) => void }) => {
  const [input, setInput] = useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSend(input);
    setInput('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col h-[75vh] -mt-4 bg-brand-surface/20 rounded-[2.5rem] p-6 border border-brand-accent/5"
    >
      <div ref={scrollRef} className="flex-1 overflow-y-auto no-scrollbar space-y-6 pb-10 scroll-smooth">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-8 p-6">
            <div className="w-20 h-20 bg-brand-magic/10 flex items-center justify-center rounded-full border border-brand-accent/20">
              <Wind className="text-brand-accent stroke-[1.5]" size={36} />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-display text-brand-accent">Seer of Travels</h2>
              <p className="text-sm font-serif italic text-brand-text/60 px-8">Speak your heart's desire, and the mystical currents of magic shall weave your perfect odyssey.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {['Plan 3 days in London', 'Hidden gems in Japan', 'Romantic Paris scenes'].map(s => (
                <button key={s} onClick={() => setInput(s)} className="px-4 py-2 bg-brand-surface border border-brand-accent/10 rounded-full text-[10px] font-bold text-brand-accent/60 uppercase">
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-6 rounded-[2rem] shadow-xl relative group/msg ${
                m.role === 'user' 
                  ? 'bg-brand-magic text-white rounded-tr-none' 
                  : 'bg-brand-surface glass-card rounded-tl-none border border-brand-accent/10'
              }`}>
                <div className="markdown-body text-sm leading-relaxed">
                  <Markdown>{m.content}</Markdown>
                </div>
                {m.role === 'ai' && onSave && (
                   <button 
                     onClick={() => onSave(m.content)}
                     className="absolute -right-4 -bottom-4 w-10 h-10 bg-brand-surface border border-brand-accent/20 rounded-full flex items-center justify-center text-brand-accent opacity-0 group-hover/msg:opacity-100 transition-all hover:scale-110 shadow-2xl z-20"
                   >
                     <Bookmark size={14} />
                   </button>
                )}
              </div>
            </motion.div>
          ))
        )}
        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-brand-surface glass-card p-6 rounded-[2rem] rounded-tl-none border border-brand-accent/10 flex items-center gap-3">
              <Loader2 className="animate-spin text-brand-accent" size={16} />
              <span className="text-xs font-serif italic text-brand-accent">Consulting the ancient maps...</span>
            </div>
          </motion.div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-auto relative">
        <div className="absolute inset-0 bg-brand-accent/5 animate-pulse-glow pointer-events-none rounded-[2rem]" />
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Where shall the magic lead you next?"
          className="w-full h-18 bg-brand-surface parchment border border-brand-accent/20 rounded-[2rem] px-8 pr-16 text-base font-serif focus:outline-none focus:border-brand-accent transition-all placeholder:text-brand-muted relative z-10"
        />
        <button 
          type="submit" 
          disabled={isLoading}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-accent text-brand-bg rounded-full flex items-center justify-center transition-transform active:scale-90 disabled:opacity-50 z-20 shadow-lg"
        >
          <Send size={20} />
        </button>
      </form>
    </motion.div>
  );
});

function MapOverlay({ venues, onClose }: { venues: Venue[], onClose: () => void }) {
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);

  // Default to first venue or some reasonable center (e.g. India)
  const defaultCenter = venues.length > 0 && venues[0].lat ? { lat: venues[0].lat, lng: venues[0].lng } : { lat: 20.5937, lng: 78.9629 };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-brand-bg flex flex-col pt-20 pb-32"
    >
      <div className="flex-1 relative overflow-hidden rounded-[2.5rem] mx-6 border border-white/5 shadow-2xl">
        <Map
          defaultCenter={defaultCenter}
          defaultZoom={venues.length > 0 ? 13 : 4}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId="DISCOVER_SCENES_MAP"
          style={{ width: '100%', height: '100%' }}
        >
          {venues.map((venue) => (
            venue.lat && venue.lng && (
              <Marker 
                key={venue.id}
                position={{ lat: venue.lat, lng: venue.lng }}
                onClick={() => setSelectedVenue(venue)}
              />
            )
          ))}

          {selectedVenue && (
            <InfoWindow
              position={{ lat: selectedVenue.lat!, lng: selectedVenue.lng! }}
              onCloseClick={() => setSelectedVenue(null)}
            >
              <div className="p-3 max-w-[220px] text-zinc-900 bg-white rounded-2xl">
                <img src={selectedVenue.image} className="w-full aspect-video object-cover rounded-xl mb-3 shadow-lg" referrerPolicy="no-referrer" />
                <h4 className="font-display font-bold text-sm tracking-tight">{selectedVenue.name}</h4>
                <p className="text-[11px] opacity-60 font-sans line-clamp-2 mt-1">{selectedVenue.description}</p>
                 <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Star size={12} className="fill-brand-accent text-brand-accent" />
                      <span className="text-xs font-bold text-brand-accent">{selectedVenue.rating}</span>
                    </div>
                    <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest">{selectedVenue.price}</span>
                 </div>
              </div>
            </InfoWindow>
          )}
        </Map>
      </div>
      <div className="p-6 text-center">
         <p className="text-[9px] font-bold text-brand-muted uppercase tracking-[0.3em]">Explore Scenes in real-time</p>
      </div>
    </motion.div>
  );
}

function PreferenceModal({ 
  options, 
  setOptions, 
  onConfirm,
  onClose
}: { 
  options: ItineraryOptions, 
  setOptions: React.Dispatch<React.SetStateAction<ItineraryOptions>>,
  onConfirm: (o: ItineraryOptions) => void,
  onClose: () => void
}) {
  const moods = ['Serene', 'Vibrant', 'Majestic', 'Heritage', 'Modern', 'Romantic'];
  const budgets = ['Budget', 'Moderate', 'Luxury', 'Ultra-Luxury'];
  const interests = ['Hidden Gems', 'Culture', 'Gastronomy', 'Nightlife', 'Relaxation', 'Adventure'];

  const toggleInterest = (interest: string) => {
    setOptions(prev => ({
      ...prev,
      preferences: prev.preferences?.includes(interest) 
        ? prev.preferences.filter(i => i !== interest)
        : [...(prev.preferences || []), interest]
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed inset-x-0 bottom-0 top-20 z-[200] bg-brand-bg/95 backdrop-blur-2xl rounded-t-[3rem] p-10 border-t border-brand-accent/20 flex flex-col space-y-10 overflow-y-auto no-scrollbar"
    >
      <div className="space-y-2 text-center">
        <h2 className="text-4xl font-display font-medium text-brand-accent">Fine-tune your Odyssey</h2>
        <p className="text-sm text-brand-muted font-sans uppercase tracking-widest">Adjust the magical currents</p>
      </div>

      <div className="space-y-8">
        {/* Mood */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/40">Mood of Travel</label>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {moods.map(m => (
              <button
                key={m}
                onClick={() => setOptions(prev => ({ ...prev, mood: m }))}
                className={`px-6 py-3 rounded-2xl text-xs font-bold border transition-all ${options.mood === m ? 'bg-brand-accent text-brand-bg border-brand-accent' : 'bg-brand-surface border-white/5 text-brand-muted'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </section>

        {/* Budget */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/40">Wealth Flux (Budget)</label>
          <div className="grid grid-cols-2 gap-3">
            {budgets.map(b => (
              <button
                key={b}
                onClick={() => setOptions(prev => ({ ...prev, budget: b as any }))}
                className={`px-4 py-4 rounded-2xl text-xs font-bold border transition-all text-left ${options.budget === b ? 'bg-brand-accent text-brand-bg border-brand-accent' : 'bg-brand-surface border-white/5 text-brand-muted'}`}
              >
                {b}
              </button>
            ))}
          </div>
        </section>

        {/* Duration */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/40">Temporal Bounds (Days: {options.duration})</label>
          <div className="px-4">
            <input 
              type="range" 
              min="1" 
              max="14" 
              value={options.duration}
              onChange={(e) => setOptions(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
              className="w-full h-2 bg-brand-surface rounded-full appearance-none slider-thumb accent-brand-accent"
            />
          </div>
        </section>

        {/* Interests */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/40">Core Interests</label>
          <div className="flex flex-wrap gap-2">
            {interests.map(i => (
              <button
                key={i}
                onClick={() => toggleInterest(i)}
                className={`px-5 py-3 rounded-full text-[10px] font-bold border transition-all ${options.preferences?.includes(i) ? 'bg-brand-accent text-brand-bg border-brand-accent' : 'bg-brand-surface border-white/5 text-brand-muted'}`}
              >
                {i}
              </button>
            ))}
          </div>
        </section>

        {/* Companions */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-accent/40">Traveling With</label>
          <input 
            type="text"
            value={options.companions}
            onChange={(e) => setOptions(prev => ({ ...prev, companions: e.target.value }))}
            placeholder="e.g. Family, Partner, Friends..."
            className="w-full bg-brand-surface border border-white/5 rounded-2xl p-4 text-sm font-sans focus:outline-none focus:border-brand-accent text-brand-accent"
          />
        </section>
      </div>

      <div className="flex gap-4 pt-4 pb-10">
        <button 
          onClick={onClose}
          className="flex-1 py-5 bg-brand-surface border border-brand-accent/20 rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent/60"
        >
          Cancel
        </button>
        <button 
          onClick={() => onConfirm(options)}
          className="flex-[2] py-5 bg-brand-accent text-brand-bg rounded-2xl text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2"
        >
          Begin Journey <Wind size={14} />
        </button>
      </div>
    </motion.div>
  );
}
