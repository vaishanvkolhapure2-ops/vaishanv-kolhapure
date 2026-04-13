/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { auth, googleProvider, db } from './firebase';
import { signInWithPopup, onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { Lobby } from './components/Lobby';
import { GameEngine } from './components/GameEngine';
import { HUD } from './components/HUD';
import { LogIn, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'gameover'>('lobby');
  const [playerData, setPlayerData] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Fetch or create user data
        const userRef = doc(db, 'users', currentUser.uid);
        const userSnap = await getDoc(userRef);
        
        if (!userSnap.exists()) {
          const newPlayerData = {
            uid: currentUser.uid,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
            level: 1,
            exp: 0,
            coins: 1000,
            diamonds: 0,
            stats: { kills: 0, wins: 0, matchesPlayed: 0 },
            createdAt: new Date().toISOString()
          };
          await setDoc(userRef, newPlayerData);
          setPlayerData(newPlayerData);
        } else {
          setPlayerData(userSnap.data());
        }

        // Listen for real-time updates
        onSnapshot(userRef, (doc) => {
          if (doc.exists()) {
            setPlayerData(doc.data());
          }
        });
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen bg-neutral-950 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen w-screen bg-neutral-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600 blur-[120px] rounded-full" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="z-10 text-center space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-6xl font-black tracking-tighter text-white uppercase italic">
              War on <span className="text-orange-500">Ground</span>
            </h1>
            <p className="text-neutral-400 font-medium tracking-widest uppercase text-sm">
              Elite Battle Royale
            </p>
          </div>

          <button
            onClick={handleLogin}
            className="group relative flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-orange-500 hover:text-white active:scale-95"
          >
            <LogIn className="w-6 h-6" />
            Sign in with Google
            <div className="absolute -inset-1 bg-white/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-black overflow-hidden relative">
      <AnimatePresence mode="wait">
        {gameState === 'lobby' && (
          <Lobby 
            key="lobby"
            playerData={playerData} 
            onStart={() => setGameState('playing')} 
          />
        )}
        {gameState === 'playing' && (
          <div key="game" className="relative h-full w-full">
            <GameEngine onGameOver={() => setGameState('lobby')} />
            <HUD playerData={playerData} onExit={() => setGameState('lobby')} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
