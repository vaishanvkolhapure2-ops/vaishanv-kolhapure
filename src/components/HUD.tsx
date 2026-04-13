import { motion } from 'motion/react';
import { Shield, Heart, Zap, Crosshair, Map as MapIcon, LogOut } from 'lucide-react';

interface HUDProps {
  playerData: any;
  onExit: () => void;
}

export function HUD({ playerData, onExit }: HUDProps) {
  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col p-6 font-sans">
      {/* Top Left: Map & Info */}
      <div className="flex gap-4 items-start">
        <div className="w-32 h-32 bg-black/60 border-2 border-white/20 rounded-xl overflow-hidden relative pointer-events-auto">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/200/200')] bg-cover opacity-50" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_10px_orange]" />
          <div className="absolute top-2 left-2 bg-black/80 px-1.5 py-0.5 rounded text-[8px] font-bold text-white uppercase">
            Bermuda
          </div>
        </div>
        
        <div className="space-y-2 pointer-events-auto">
          <div className="flex items-center gap-2 bg-black/60 px-3 py-1 rounded-lg border border-white/10">
            <Zap className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-white font-bold text-xs uppercase tracking-widest">Safe Zone: 02:45</span>
          </div>
          <div className="flex items-center gap-2 bg-black/60 px-3 py-1 rounded-lg border border-white/10">
            <LogOut className="w-4 h-4 text-red-400" />
            <button onClick={onExit} className="text-white font-bold text-xs uppercase tracking-widest hover:text-red-400 transition-colors">
              Exit Match
            </button>
          </div>
        </div>
      </div>

      {/* Top Right: Kill Feed */}
      <div className="absolute top-6 right-6 flex flex-col items-end gap-2">
        <div className="bg-black/60 px-4 py-2 rounded-lg border border-white/10 flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-neutral-400 uppercase font-bold">Alive</span>
            <span className="text-xl font-black text-white leading-none">48</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-neutral-400 uppercase font-bold">Kills</span>
            <span className="text-xl font-black text-orange-500 leading-none">0</span>
          </div>
        </div>
      </div>

      {/* Mobile Joystick Visual */}
      <div className="absolute bottom-12 left-12 w-32 h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center pointer-events-none md:hidden">
        <div className="w-12 h-12 rounded-full bg-white/20 border border-white/30 shadow-xl" />
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div className="w-full h-px bg-white" />
          <div className="h-full w-px bg-white" />
        </div>
      </div>

      {/* Bottom Center: Health & Armor */}
      <div className="mt-auto self-center flex flex-col items-center gap-4 w-full max-w-md">
        <div className="w-full space-y-2">
          {/* Armor Bar */}
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-blue-400" />
            <div className="flex-1 h-3 bg-black/60 rounded-full border border-white/10 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '80%' }}
                className="h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
              />
            </div>
            <span className="text-blue-400 font-black text-sm w-8">80</span>
          </div>
          
          {/* Health Bar */}
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-red-500 fill-current" />
            <div className="flex-1 h-5 bg-black/60 rounded-full border border-white/10 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                className="h-full bg-gradient-to-r from-red-600 to-red-400 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
              />
            </div>
            <span className="text-white font-black text-lg w-8">200</span>
          </div>
        </div>

        {/* Weapon Info */}
        <div className="bg-black/60 px-8 py-4 rounded-2xl border border-white/10 flex items-center gap-8 pointer-events-auto">
          <div className="flex flex-col">
            <span className="text-[10px] text-neutral-400 uppercase font-bold tracking-widest">Assault Rifle</span>
            <span className="text-2xl font-black text-white italic tracking-tighter uppercase">AK-47</span>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-black text-orange-500">30</span>
            <span className="text-xl font-bold text-neutral-500">/ 120</span>
          </div>
        </div>
      </div>

      {/* Controls Overlay (Visual only) */}
      <div className="absolute bottom-12 right-12 flex flex-col items-end gap-6 pointer-events-auto">
        <div className="flex gap-4">
          <ControlButton icon={<Zap className="w-6 h-6" />} color="bg-blue-500" />
          <ControlButton 
            icon={<Crosshair className="w-8 h-8" />} 
            color="bg-orange-600" 
            large 
            onClick={() => (window as any).shoot?.()}
          />
        </div>
        <div className="flex gap-4">
          <ControlButton icon={<div className="font-black">JUMP</div>} color="bg-white/10" />
          <ControlButton icon={<div className="font-black">RELOAD</div>} color="bg-white/10" />
        </div>
      </div>
    </div>
  );
}

function ControlButton({ icon, color, large = false, onClick }: { icon: React.ReactNode; color: string; large?: boolean; onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`${color} ${large ? 'w-24 h-24' : 'w-16 h-16'} rounded-full flex items-center justify-center text-white shadow-xl active:scale-90 transition-transform border border-white/20`}
    >
      {icon}
    </button>
  );
}
