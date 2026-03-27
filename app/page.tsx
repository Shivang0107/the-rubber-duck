import { Header } from '@/components/layout/Header';
import { FooterCTA } from '@/components/layout/FooterCTA';
import { Hero } from '@/components/home/Hero';
import { MockTerminal } from '@/components/home/MockTerminal';
import { Features } from '@/components/home/Features';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-slate-200 selection:bg-amber-500/30 selection:text-amber-500 font-sans relative overflow-x-hidden">
      
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/10 blur-[120px]" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-900/10 blur-[100px]" />
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] rounded-full bg-blue-900/10 blur-[120px]" />
      </div>

      <Header />

      <main className="relative z-10 max-w-6xl mx-auto px-6 pb-32">
        <Hero />
        <MockTerminal />
        <Features />
      </main>

      <FooterCTA />
    </div>
  );
}
