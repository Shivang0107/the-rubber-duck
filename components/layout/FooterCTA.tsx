import Link from 'next/link';

export function FooterCTA() {
  return (
    <footer className="border-t border-slate-800/60 bg-[#020202] py-24 px-6 text-center relative z-10">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        <h2 className="text-2xl md:text-3xl font-light italic text-slate-300 mb-6 font-serif tracking-wide">
          &quot;I stopped taking the easy way out and started actually solving again.&quot;
        </h2>
        <span className="font-mono text-xs text-slate-600 mb-20 block uppercase tracking-widest">
          — the moment it clicks
        </span>

        <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to actually solve it?
        </h3>
        <p className="text-slate-500 mb-12 font-light">
          No signups. No answers. Just the right questions.
        </p>

        <Link 
          href="/session"
          className="group inline-flex items-center justify-center px-10 py-5 font-mono text-sm font-bold tracking-widest text-amber-500 uppercase rounded border border-amber-500/20 bg-black hover:border-amber-500 shadow-lg hover:shadow-[0_0_40px_rgba(245,158,11,0.15)] transition-all"
        >
          <span>Start Your First Session</span>
          <span className="ml-4 group-hover:translate-x-1.5 transition-transform">→</span>
        </Link>

      </div>
    </footer>
  );
}
