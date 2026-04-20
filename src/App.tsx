import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Activity, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-black relative selection:bg-magenta-500 selection:text-white">
      {/* GLOBAL OVERLAYS */}
      <div className="fixed inset-0 pointer-events-none z-50 scanlines opacity-50" />
      <div className="fixed inset-0 pointer-events-none z-40 static-noise" />

      {/* HEADER RAIL */}
      <header className="w-full h-12 bg-black border-b-4 border-cyan-500 flex items-center justify-between px-6 z-30 relative">
        <div className="flex items-center gap-4">
          <Terminal size={20} className="text-cyan-500 animate-pulse" />
          <span className="font-mono text-sm font-black text-cyan-400 tracking-[0.3em]">GLITCH_ARCADIA_V8.0</span>
        </div>
        <div className="flex items-center gap-8">
           <div className="hidden md:flex items-center gap-2">
             <Activity size={14} className="text-magenta-500" />
             <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">System_Sync: ACTIVE</span>
           </div>
           <div className="flex items-center gap-2">
             <Zap size={14} className="text-cyan-500" />
             <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Core_Temp: STABLE</span>
           </div>
        </div>
      </header>

      <main className="p-4 md:p-12 relative z-10 grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-12 items-start max-w-[1600px] mx-auto">
        
        {/* GAME SECTOR */}
        <div className="flex flex-col gap-8">
          <div className="relative">
            <h1 className="text-6xl md:text-[12rem] font-black text-white italic leading-none relative group select-none">
              <span className="glitch-active block absolute top-0 left-0 text-magenta-500 opacity-60 pointer-events-none" data-text="NEURAL_SNAKE">NEURAL_SNAKE</span>
              <span className="relative z-10">NEURAL</span>
              <span className="block text-cyan-500 ml-[10%]">SNAKE_</span>
            </h1>
            <p className="max-w-md text-xs font-bold text-white/40 uppercase tracking-[0.4em] leading-relaxed mt-4">
              &gt; DATA_HARVESTING_PROTOCOL_INITIATED. <br />
              &gt; CONSUME_PACKETS. <br />
              &gt; AVOID_SELF_INTERSECTION.
            </p>
          </div>

          <div className="flex justify-center md:justify-start">
            <SnakeGame />
          </div>
        </div>

        {/* MEDIA SECTOR */}
        <aside className="sticky top-12 flex flex-col gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-magenta-500">
               <div className="h-[2px] flex-1 bg-magenta-500" />
               <span className="text-[10px] font-black uppercase tracking-widest">Sub_Module_02</span>
               <div className="h-[2px] w-8 bg-magenta-500" />
            </div>
            <MusicPlayer />
          </div>

          <div className="bg-cyan-900/10 border-2 border-cyan-500/30 p-6 space-y-6 tearing">
             <div className="space-y-2">
               <h3 className="text-xs font-black text-cyan-400">&gt; KERNEL_STATUS</h3>
               <div className="h-1 w-full bg-cyan-900/40">
                  <motion.div 
                    initial={{ width: "10%" }}
                    animate={{ width: "95%" }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="h-full bg-cyan-500 glitch-active"
                  />
               </div>
             </div>
             <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-cyan-500/60 uppercase">
                <div className="p-2 border border-cyan-500/20">MEM_DUMP: OK</div>
                <div className="p-2 border border-cyan-500/20">PROC_ID: 9872</div>
                <div className="p-2 border border-cyan-500/20">NET_WAVE: HIGH</div>
                <div className="p-2 border border-cyan-500/20">UPTIME: 99.9%</div>
             </div>
          </div>
        </aside>
      </main>

      {/* FOOTER DECOR */}
      <footer className="fixed bottom-0 left-0 w-full p-4 flex justify-between items-end z-30 pointer-events-none">
        <div className="text-[9px] font-mono text-white/20 uppercase tracking-[0.5em] [writing-mode:vertical-rl]">
          REDUNDANCY_TEST_PHASE_04
        </div>
        <div className="text-[9px] font-mono text-white/20 uppercase tracking-[0.5em]">
          PROJECT_GLITCH_ART // ENCRYPTED_BUILD
        </div>
      </footer>
    </div>
  );
}
