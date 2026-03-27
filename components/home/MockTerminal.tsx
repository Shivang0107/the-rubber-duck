export function MockTerminal() {
  return (
    <section className="mb-32 relative group">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
      <div className="relative rounded-xl border border-slate-800 bg-black shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="h-12 border-b border-slate-800/80 bg-[#050505] flex items-center px-6">
          <div className="flex gap-2 mr-6">
            <div className="w-3 h-3 rounded-full bg-slate-700/50" />
            <div className="w-3 h-3 rounded-full bg-slate-700/50" />
            <div className="w-3 h-3 rounded-full bg-slate-700/50" />
          </div>
          <div className="font-mono text-xs text-slate-500 flex-1 text-center pr-10 hover:text-slate-400 transition-colors cursor-default">
            session — sliding window
          </div>
        </div>
        
        {/* Terminal Body */}
        <div className="p-8 md:p-12 font-mono text-sm md:text-base leading-relaxed">
          
          <div className="flex gap-6 mb-8 group/line text-left items-start">
            <div className="w-12 pt-1 uppercase text-xs tracking-wider font-bold text-amber-500 shrink-0">duck</div>
            <div className="flex-1 text-slate-300 relative pl-6 border-l border-slate-800">
              What is the absolute brute-force approach here?
            </div>
          </div>

          <div className="flex gap-6 mb-8 group/line text-left items-start">
            <div className="w-12 pt-1 uppercase text-xs tracking-wider text-slate-500 shrink-0 text-right pr-6">you</div>
            <div className="flex-1 text-slate-400">
              I guess I&apos;d check every subarray with two nested loops... O(n&sup2;)
            </div>
          </div>

          <div className="flex gap-6 mb-8 group/line text-left items-start">
            <div className="w-12 pt-1 uppercase text-xs tracking-wider font-bold text-amber-500 shrink-0">duck</div>
            <div className="flex-1 text-slate-300 relative pl-6 border-l border-slate-800">
              Good. Now — what redundant work are those nested loops doing that you could eliminate?
            </div>
          </div>

          <div className="flex gap-6 mb-8 group/line text-left items-start">
            <div className="w-12 pt-1 uppercase text-xs tracking-wider text-slate-500 shrink-0 text-right pr-6">you</div>
            <div className="flex-1 text-slate-400">
              Wait... I&apos;m recalculating the sum from scratch each time. I could just slide the window and subtract/add...
            </div>
          </div>

          <div className="flex gap-6 mb-8 group/line text-left items-start">
            <div className="w-12 pt-1 uppercase text-xs tracking-wider font-bold text-amber-500 shrink-0">duck</div>
            <div className="flex-1 text-slate-300 relative pl-6 border-l border-slate-800 flex items-center">
              There it is. What&apos;s the time complexity now?
            </div>
          </div>

          <div className="flex gap-6 text-left items-center pt-2">
            <div className="w-12 pt-1 uppercase text-xs tracking-wider text-slate-500 shrink-0 text-right pr-6">you</div>
            <div className="flex-1 text-slate-400 relative flex items-center h-6">
              <span className="w-2 h-4 bg-amber-500 animate-pulse ml-1" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
