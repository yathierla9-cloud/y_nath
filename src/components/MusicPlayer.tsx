import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Play, Pause, SkipForward, SkipBack, ListMusic } from 'lucide-react';
import { Track } from '../types';

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEURAL_PULSE',
    artist: 'CYBER_RUNNER_V1',
    url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_317424bd0d.mp3',
    duration: '03:45'
  },
  {
    id: '2',
    title: 'DIGITAL_HORIZON',
    artist: 'SYNTH_MASTER_X',
    url: 'https://cdn.pixabay.com/audio/2022/10/18/audio_31c29096a0.mp3',
    duration: '04:20'
  },
  {
    id: '3',
    title: 'MIDNIGHT_DRIVE',
    artist: 'NIGHT_OWL_PROX',
    url: 'https://cdn.pixabay.com/audio/2022/03/10/audio_c8c8a7351b.mp3',
    duration: '02:58'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const nextTrack = () => setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  const prevTrack = () => setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  return (
    <div className="w-full max-w-sm bg-black border-4 border-magenta-500 p-4 font-mono relative tearing">
      <audio ref={audioRef} src={currentTrack.url} onTimeUpdate={handleTimeUpdate} onEnded={nextTrack} />

      <div className="flex flex-col gap-4">
        {/* Visualizer Placeholder / Header */}
        <div className="h-40 bg-magenta-900/20 border-2 border-magenta-500 relative overflow-hidden group">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`w-full h-1 bg-magenta-500/50 ${isPlaying ? 'glitch-active' : ''}`} />
          </div>
          <div className="absolute top-2 left-2 text-[10px] text-magenta-400 font-bold tracking-widest">
            ENCODED_STREAM_0X{currentTrack.id}
          </div>
        </div>

        {/* Info */}
        <div className="border-b-2 border-magenta-500 pb-2">
          <h3 className="text-xl font-black text-white italic truncate">{currentTrack.title}</h3>
          <p className="text-magenta-400 text-xs font-bold">&gt;&gt; {currentTrack.artist}</p>
        </div>

        {/* Progress */}
        <div className="space-y-1">
          <div className="w-full h-6 bg-magenta-900/40 border border-magenta-500 relative">
            <div className="h-full bg-cyan-500" style={{ width: `${progress}%` }} />
            <span className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-bold mix-blend-difference">
              PROGRESS_LOAD: {Math.floor(progress)}%
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center gap-2">
          <button onClick={prevTrack} className="flex-1 py-2 bg-black border-2 border-magenta-500 text-magenta-500 hover:bg-magenta-500 hover:text-black font-black">
            REV
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex-1 py-3 bg-cyan-500 text-black font-black text-xl hover:bg-white flex items-center justify-center"
          >
            {isPlaying ? <Pause /> : <Play />}
          </button>
          <button onClick={nextTrack} className="flex-1 py-2 bg-black border-2 border-magenta-500 text-magenta-500 hover:bg-magenta-500 hover:text-black font-black">
            FWD
          </button>
        </div>

        <div className="flex justify-between items-center text-[10px] text-white/40 border-t border-magenta-500/30 pt-2">
          <span>SRC: EXTERNAL_NODE</span>
          <span className="flex items-center gap-1"><ListMusic size={12} /> ARCHIVE_LIST</span>
        </div>
      </div>
    </div>
  );
}
