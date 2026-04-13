import { motion } from 'motion/react';
import { Play, Settings, Trophy, User, Coins, Diamond, LogOut } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

interface LobbyProps {
  playerData: any;
  onStart: () => void;
}

export function Lobby({ playerData, onStart }: LobbyProps) {
  if (!playerData) return null;

  return (
    <div className="h-full w-full bg-neutral-900 flex flex-col relative overflow-hidden">
      {/* Background 3D-like effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,106,0,0.1),transparent_70%)]" />
      
      {/* Top Bar */}
      <div className="z-10 flex items-center justify-between p-6 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img 
              src={playerData.photoURL || `https://picsum.photos/seed/${playerData.uid}/100/100`} 
              alt="Avatar" 
              className="w-14 h-14 rounded-full border-2 border-orange-500 p-0.5"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-1 -right-1 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              LVL {playerData.level}
            </div>
          </div>
          <div>
            <h2 className="text-white font-bold text-lg leading-none">{playerData.displayName}</h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-32 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500" style={{ width: '40%' }} />
              </div>
              <span className="text-[10px] text-neutral-400 font-bold uppercase">EXP 40%</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
            <Coins className="w-4 h-4 text-yellow-500" />
            <span className="text-white font-bold text-sm">{playerData.coins}</span>
          </div>
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
            <Diamond className="w-4 h-4 text-blue-400" />
            <span className="text-white font-bold text-sm">{playerData.diamonds}</span>
          </div>
          <button 
            onClick={() => signOut(auth)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <LogOut className="w-5 h-5 text-neutral-400" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center relative">
        {/* Character Placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-0"
        >
          <div className="w-64 h-[400px] bg-neutral-800/50 rounded-3xl border border-white/5 flex items-center justify-center overflow-hidden">
             <User className="w-32 h-32 text-neutral-700" />
             {/* Animated Glow */}
             <div className="absolute inset-0 bg-gradient-to-t from-orange-500/20 to-transparent animate-pulse" />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/40 blur-xl rounded-full" />
        </motion.div>

        {/* Side Menu */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10">
          <MenuButton icon={<Trophy className="w-6 h-6" />} label="Ranked" />
          <MenuButton icon={<Settings className="w-6 h-6" />} label="Settings" />
          <MenuButton icon={<User className="w-6 h-6" />} label="Vault" />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-12 flex flex-col items-center gap-6 z-10">
        <div className="flex gap-4">
          <ModeSelector label="CLASSIC" active />
          <ModeSelector label="CLASH SQUAD" />
          <ModeSelector label="TRAINING" />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="group relative bg-orange-600 hover:bg-orange-500 text-white px-20 py-6 rounded-xl font-black text-3xl tracking-widest uppercase italic shadow-[0_0_40px_rgba(234,88,12,0.4)] transition-all overflow-hidden"
        >
          <div className="relative z-10 flex items-center gap-4">
            <Play className="w-8 h-8 fill-current" />
            START
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </motion.button>
      </div>
    </div>
  );
}

function MenuButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="group flex flex-col items-center gap-1">
      <div className="p-4 bg-black/60 border border-white/10 rounded-2xl group-hover:bg-orange-600 group-hover:border-orange-400 transition-all text-neutral-400 group-hover:text-white">
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 group-hover:text-orange-500 transition-colors">
        {label}
      </span>
    </button>
  );
}

function ModeSelector({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <button className={`px-6 py-2 rounded-lg font-bold text-sm tracking-tighter transition-all ${
      active 
        ? 'bg-white text-black shadow-lg' 
        : 'bg-black/40 text-neutral-500 border border-white/5 hover:bg-white/10'
    }`}>
      {label}
    </button>
  );
}
