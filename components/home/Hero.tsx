import Link from 'next/link';

export function Hero() {
  return (
    <section className="pt-20 pb-16 md:pt-32 md:pb-24 flex flex-col items-center text-center">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-800 bg-slate-900/50 backdrop-blur-sm mb-12">
        <span className="text-amber-500">✨</span>
        <span className="font-mono text-xs text-slate-400 tracking-wide">stop copy-pasting solutions. start solving.</span>
      </div>

      <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
        <span className="block text-white">Solve DSA problems</span>
        <span className="block text-amber-500 mt-2">without the answer key.</span>
      </h1>

      <p className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed font-light mb-12">
        The Rubber Duck is a Socratic companion for algorithm problems. It never gives you the solution — it asks the right questions until you find it yourself.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-8">
        <Link 
          href="/session"
          className="group relative inline-flex items-center justify-center px-8 py-4 font-mono text-sm font-medium tracking-widest text-amber-500 uppercase overflow-hidden rounded-md border border-amber-500/30 bg-black hover:border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.1)] hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] transition-all"
        >
          <span>Start Solving</span>
          <span className="ml-3 group-hover:translate-x-1 transition-transform">→</span>
        </Link>
        
        <a href="#how" className="font-mono text-xs text-slate-500 hover:text-slate-300 underline underline-offset-4 decoration-slate-700 hover:decoration-slate-400 transition-all">
          how does it work?
        </a>
      </div>
    </section>
  );
}
