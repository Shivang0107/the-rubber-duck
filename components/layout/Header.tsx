import Link from 'next/link';

export function Header() {
  return (
    <header className="relative z-10 flex items-center justify-between px-6 py-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🦆</span>
        <span className="font-mono text-sm tracking-widest text-slate-400">THE RUBBER DUCK</span>
      </div>
      <Link 
        href="/session" 
        className="font-mono text-xs uppercase tracking-widest text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2 border border-slate-800 rounded-md px-4 py-2 hover:border-amber-500/50 hover:bg-amber-500/10"
      >
        Launch <span className="text-amber-500">→</span>
      </Link>
    </header>
  );
}
