import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from './FirebaseProvider';
import { collection, query, where, onSnapshot, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Bookmark, Trash2, Calendar, MapPin, Sparkles } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../lib/firebaseUtils';
import Markdown from 'react-markdown';

export const GrimoireView: React.FC = () => {
  const { user, signIn, logout } = useAuth();
  const [savedItems, setSavedItems] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;

    const path = `users/${user.uid}/saved_itineraries`;
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSavedItems(items);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [user]);

  const deleteItem = async (id: string) => {
    if (!user) return;
    const path = `users/${user.uid}/saved_itineraries/${id}`;
    try {
      await deleteDoc(doc(db, path));
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, path);
    }
  };

  if (!user) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="py-20 text-center space-y-10"
      >
        <div className="w-32 h-32 bg-brand-surface rounded-[2.5rem] flex items-center justify-center mx-auto border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-brand-accent/5 group-hover:scale-150 transition-transform duration-1000" />
          <Bookmark size={48} className="text-brand-accent/20 relative z-10" />
        </div>
        <div className="space-y-4 px-10">
          <h2 className="text-4xl font-display font-medium">The Eternal Grimoire</h2>
          <p className="text-sm text-brand-muted font-sans font-light leading-relaxed">
            Seal your magical discoveries within these hallowed pages. 
            Sign in to preserve your odysseys across the realms.
          </p>
        </div>
        <button 
          onClick={signIn}
          className="px-12 py-5 bg-brand-accent text-brand-bg rounded-2xl text-xs font-bold tracking-[0.3em] uppercase hover:scale-105 active:scale-95 transition-all shadow-2xl"
        >
          Unseal Grimoire
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-12"
    >
      {/* Profile Header */}
      <div className="flex items-center gap-6 p-8 bg-brand-surface/40 parchment rounded-[2.5rem] border border-brand-accent/10">
        <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-brand-accent/20">
          <img src={user.photoURL || ''} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-display font-medium text-brand-accent">{user.displayName}</h3>
          <p className="text-[10px] text-brand-muted uppercase tracking-widest font-sans font-bold">Grand Diviner</p>
          <button onClick={logout} className="mt-2 text-[9px] text-brand-accent/40 font-sans tracking-widest hover:text-brand-accent transition-colors">DISSOLVE SESSION</button>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent/40 font-sans">Stored Odysseys</h2>
          <span className="text-[10px] font-bold text-brand-accent/60 font-sans">{savedItems.length} SCROLLS</span>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {savedItems.length > 0 ? savedItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group p-8 bg-brand-surface/40 parchment border border-brand-accent/5 rounded-[2.5rem] space-y-6 hover:border-brand-accent/20 transition-all relative"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MapPin size={14} className="text-brand-accent" />
                    <span className="text-xl font-display font-medium">{item.city}</span>
                  </div>
                  <button 
                    onClick={() => deleteItem(item.id)}
                    className="p-3 text-brand-accent/20 hover:text-red-500/50 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="prose prose-invert prose-sm max-w-none text-brand-muted font-serif line-clamp-4 mask-fade-bottom">
                  <Markdown>{item.content}</Markdown>
                </div>

                <div className="flex items-center gap-4 text-[10px] font-sans font-bold tracking-widest text-brand-accent/40">
                  <Calendar size={12} />
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </motion.div>
            )) : (
              <div className="py-20 text-center space-y-4 opacity-20">
                <Sparkles size={32} className="mx-auto" />
                <p className="italic font-serif">Your grimoires are empty... for now.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
