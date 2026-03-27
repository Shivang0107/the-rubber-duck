import { Lightbulb, Code2, BrainCircuit, Anchor, Zap, ShieldAlert, BadgeCheck } from 'lucide-react';

export function Features() {
  return (
    <>
      {/* Feature 1: The Duck Asks */}
      <section className="mb-32">
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-6 border border-amber-500/20 px-3 py-1 rounded">The Duck Asks</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-slate-100">Questions that trigger &quot;Aha!&quot; moments</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
          
          <div className="p-8 rounded-xl border border-slate-800 bg-[#080808] flex items-start gap-4 hover:border-slate-700 transition-colors">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
            <p className="font-mono text-slate-300 text-sm md:text-base leading-relaxed italic">
              &quot;Where exactly does your current logic break at the edge cases?&quot;
            </p>
          </div>
          
          <div className="p-8 rounded-xl border border-slate-800 bg-[#080808] flex items-start gap-4 hover:border-slate-700 transition-colors">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-1" />
            <p className="font-mono text-slate-300 text-sm md:text-base leading-relaxed italic">
              &quot;If you can&apos;t use a Hash Map, what&apos;s your next move?&quot;
            </p>
          </div>

        </div>
        
        <div className="mt-12 text-center text-slate-400 font-light">
          <p>Answering these questions is usually enough to crack the problem.</p>
          <p className="mt-2">The duck doesn&apos;t solve — <strong className="text-white font-medium">you do</strong>.</p>
        </div>
      </section>

      {/* Feature 2: Process Grid */}
      <section id="how" className="mb-32">
        <span className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-6 block border-l-2 border-amber-500 pl-4">Process</span>
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-slate-100">Three steps to the optimal solution</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-8 rounded-xl border border-slate-800/60 bg-gradient-to-br from-[#080808] to-black hover:border-amber-500/20 transition-all relative group overflow-hidden">
            <span className="absolute top-8 right-8 font-mono text-xs text-slate-800 font-bold">01</span>
            <Code2 className="w-6 h-6 text-amber-500 mb-8 opacity-80" />
            <h3 className="text-xl font-medium mb-4 text-white">Paste the Problem</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              Drop your DSA problem statement. Two Sum, LRU Cache, whatever's keeping you up.
            </p>
          </div>

          <div className="p-8 rounded-xl border border-slate-800/60 bg-gradient-to-br from-[#080808] to-black hover:border-amber-500/20 transition-all relative group overflow-hidden">
            <span className="absolute top-8 right-8 font-mono text-xs text-slate-800 font-bold">02</span>
            <BrainCircuit className="w-6 h-6 text-amber-500 mb-8 opacity-80" />
            <h3 className="text-xl font-medium mb-4 text-white">Think Out Loud</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              The Duck asks Socratic questions — forcing you to articulate your brute force and bottlenecks.
            </p>
          </div>

          <div className="p-8 rounded-xl border border-slate-800/60 bg-gradient-to-br from-[#080808] to-black hover:border-amber-500/20 transition-all relative group overflow-hidden">
            <span className="absolute top-8 right-8 font-mono text-xs text-slate-800 font-bold">03</span>
            <BadgeCheck className="w-6 h-6 text-amber-500 mb-8 opacity-80" />
            <h3 className="text-xl font-medium mb-4 text-white">Own the Solution</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-light">
              No spoon-fed answers. You arrive at the O(n) math yourself, building true intuition.
            </p>
          </div>

        </div>
      </section>

      {/* Feature 3: Why it Works Grid */}
      <section>
        <span className="font-mono text-xs text-amber-500 uppercase tracking-widest mb-6 block border-l-2 border-amber-500 pl-4">Why This Works</span>
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-slate-100">Stop grinding. Start understanding.</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div className="p-8 rounded-xl border border-slate-800/50 bg-[#050505] flex gap-6">
            <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <h4 className="font-medium text-slate-200 mb-2">Never gives you the answer</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Forces you to reason through brute force → optimal on your own.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-xl border border-slate-800/50 bg-[#050505] flex gap-6">
            <Zap className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <h4 className="font-medium text-slate-200 mb-2">Builds real intuition</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Answering &apos;why does this break at edge cases?&apos; is worth 10 LeetCode submits.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-xl border border-slate-800/50 bg-[#050505] flex gap-6">
            <Anchor className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <h4 className="font-medium text-slate-200 mb-2">Works for any pattern</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                Sliding window, DP, graphs, greedy — the duck adapts to your problem.
              </p>
            </div>
          </div>

          <div className="p-8 rounded-xl border border-slate-800/50 bg-[#050505] flex gap-6">
              <span className="text-amber-500 font-mono text-sm shrink-0">{"{ }"}</span>
            <div>
              <h4 className="font-medium text-slate-200 mb-2">Free. No signup. Ever.</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-light">
                No accounts. No paywalls. Just you, the duck, and the algorithm.
              </p>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
