import Link from 'next/link';

interface SessionHeaderProps {
  messageCount: number;
  onReset: () => void;
}

export function SessionHeader({ messageCount, onReset }: SessionHeaderProps) {
  return (
    <header className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-slate-900 bg-black/80 backdrop-blur-sm">
      <Link 
        href="/" 
        className="text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-2 tracking-wider"
      >
        <span>←</span> exit
      </Link>
      
      <div className="flex items-center gap-3 text-slate-400">
        <span className="text-amber-500 text-xs shadow-[0_0_8px_rgba(245,158,11,0.5)] rounded-full">●</span>
        <span className="tracking-wide">session</span>
        <span className="border border-amber-500/30 text-amber-500 px-3 py-1 text-xs rounded-full">
          understand
        </span>
      </div>
      
      <div className="flex items-center gap-4 text-slate-500 text-sm tracking-widest">
        <span>{messageCount} msgs</span>
        <button 
          onClick={onReset}
          className="hover:text-slate-300" 
          title="Reset Session"
        >
          ↺
        </button>
      </div>
    </header>
  );
}
