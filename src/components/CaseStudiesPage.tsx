import { useState } from 'react';
import { Rocket, Target, Zap, Clock, Tool, ChevronRight, ArrowLeft, Image as ImageIcon, CheckCircle } from 'lucide-react';
import { useCaseStudies } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';
import { CaseStudy } from '../utils/storage';

export function CaseStudiesPage() {
  useScrollReset();
  const studies = useCaseStudies();
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);

  if (selectedStudy) {
    return (
      <div className="min-h-screen bg-white">
        <header className="pt-24 pb-20 px-6 border-b-8 border-black relative">
           <div className="max-w-6xl mx-auto">
             <button 
                onClick={() => setSelectedStudy(null)}
                className="flex items-center gap-2 uppercase tracking-widest text-[10px] font-black border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-all mb-12"
              >
                <ArrowLeft className="w-4 h-4" /> REPOSITORY
              </button>
              
              <div className="flex flex-col md:flex-row gap-12 items-end">
                <div className="flex-1">
                   <div className="flex items-center gap-4 mb-4">
                      <span className="text-[10px] uppercase tracking-widest font-black text-red-600 px-3 py-1 border border-red-600">{selectedStudy.timeline}</span>
                      <span className="text-[10px] uppercase tracking-widest font-black text-gray-400">PROJECT LOG #{selectedStudy.id.slice(0, 4)}</span>
                   </div>
                   <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4">{selectedStudy.title}</h1>
                </div>
                <div className="flex-1 max-w-sm border-l-4 border-black pl-8">
                   <h4 className="text-[10px] uppercase tracking-widest font-black text-gray-500 mb-4 flex items-center gap-2"><Target className="w-4 h-4" /> THE CHALLENGE</h4>
                   <p className="text-lg font-serif italic text-gray-700 leading-relaxed">{selectedStudy.problemStatement}</p>
                </div>
              </div>
           </div>
        </header>

        <main className="py-24 px-6 max-w-6xl mx-auto space-y-32">
           {/* Tools Section */}
           <section className="flex flex-wrap gap-8 items-center py-12 border-b-2 border-black border-dashed">
              <span className="text-[10px] uppercase tracking-[0.4em] font-black text-gray-400">STACK.UTILIZED</span>
              <div className="flex flex-wrap gap-4">
                 {selectedStudy.tools.map((tool, i) => (
                    <span key={i} className="px-6 py-2 bg-black text-white uppercase tracking-widest text-xs font-bold">{tool}</span>
                 ))}
              </div>
           </section>

           {/* Gallery Section */}
           {selectedStudy.images.length > 0 && (
             <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {selectedStudy.images.map((img, i) => (
                   <div key={i} className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] aspect-video overflow-hidden group">
                      <img src={img} alt={`Process ${i}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105" />
                   </div>
                ))}
             </section>
           )}

           {/* Process Section */}
           <section className="space-y-24">
              <h2 className="text-[10px] uppercase tracking-[0.5em] font-black border-b-2 border-black inline-block pb-2">EXECUTION.PHASES</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                 {selectedStudy.process.map((step, i) => (
                    <div key={i} className="relative group">
                       <div className="flex items-center gap-6 mb-8 translate-x-4 group-hover:translate-x-0 transition-transform">
                          <span className="w-16 h-16 border-4 border-black flex items-center justify-center font-black text-2xl group-hover:bg-red-600 group-hover:border-red-600 group-hover:text-white transition-all shrink-0">
                             0{i+1}
                          </span>
                          <h3 className="text-3xl font-black uppercase tracking-tighter border-b-4 border-black pb-2 group-hover:border-red-600 transition-colors">
                             {step.title}
                          </h3>
                       </div>
                       <div className="pl-24">
                          <p className="text-xl font-serif text-gray-700 leading-loose italic">{step.content}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </section>

           {/* Outcome Section */}
           <section className="bg-black text-white p-12 md:p-20 relative overflow-hidden shadow-[16px_16px_0px_0px_rgba(220,38,38,1)]">
              <div className="absolute top-0 right-0 p-12 opacity-5">
                 <CheckCircle className="w-40 h-40 scale-150 rotate-12" />
              </div>
              <div className="max-w-3xl relative z-10">
                 <span className="text-[10px] uppercase tracking-[0.5em] font-black text-red-600 mb-8 block">THE.DENOUEMENT</span>
                 <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">THE OUTCOME</h2>
                 <p className="text-2xl md:text-3xl font-serif italic leading-relaxed text-gray-300">
                    "{selectedStudy.outcome}"
                 </p>
              </div>
           </section>
        </main>
        
        <footer className="py-32 bg-white border-t-8 border-black text-center">
           <button 
             onClick={() => {
                setSelectedStudy(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
             }}
             className="px-12 py-6 bg-black text-white uppercase tracking-[0.4em] font-black hover:bg-red-600 transition-colors shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:scale-95"
           >
              BACK TO EXPLORE
           </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative bg-white overflow-hidden border-b-8 border-black">
        <div className="absolute inset-0 pattern-dots opacity-5"></div>
        <div 
          ref={heroRef}
          className="max-w-6xl mx-auto relative z-10 transition-all duration-1000"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(40px)' }}
        >
           <span className="inline-block px-4 py-1 bg-black text-white uppercase tracking-[0.4em] text-[10px] font-black mb-8 animate-pulse">
            Structured Log: v3.0
          </span>
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-black mb-12 leading-none">
            CASE <br />
            STUDIES.
          </h1>
          <div className="max-w-2xl flex flex-col md:flex-row gap-12 md:items-center">
             <div className="w-12 h-12 bg-black shrink-0 flex items-center justify-center">
                <Rocket className="text-white w-6 h-6" />
             </div>
             <p className="text-xl text-gray-700 font-serif italic border-l-4 border-black pl-8 leading-relaxed">
              Dismantling complex design and research problems phase-by-phase. From abstract inquiries to validated solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Studies Grid */}
      <section className="py-32 px-6 bg-[#f0f0f0]">
        <div className="max-w-7xl mx-auto">
          {studies.length === 0 ? (
            <div className="text-center py-40 border-4 border-dashed border-gray-400">
               <h3 className="uppercase tracking-[0.3em] text-gray-500 font-black text-2xl">Awaiting Case Submission.</h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {studies.map((item, index) => (
                 <div key={item.id} className="group relative bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all overflow-hidden cursor-pointer" onClick={() => setSelectedStudy(item)}>
                    <div className="absolute top-0 right-0 p-4 opacity-5 bg-black group-hover:bg-red-600 transition-colors">
                       <Zap className="w-40 h-40 scale-150 rotate-45 group-hover:rotate-0 transition-transform" />
                    </div>
                    {item.images[0] && (
                      <div className="h-64 border-b-4 border-black overflow-hidden relative">
                         <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0 group-hover:scale-105 duration-700" />
                          <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-[9px] uppercase tracking-widest font-black uppercase">
                            VIEW FULL RECORD
                          </div>
                      </div>
                    )}
                    <div className="p-10 relative z-10">
                       <div className="flex items-center justify-between mb-6">
                          <span className="text-[10px] uppercase tracking-widest font-black text-red-600">{item.timeline}</span>
                          <div className="flex gap-2">
                             {item.tools.slice(0, 3).map((t, i) => (
                               <span key={i} className="text-[8px] uppercase tracking-widest border border-gray-300 px-1.5 py-0.5 group-hover:border-black transition-colors font-bold">{t}</span>
                             ))}
                          </div>
                       </div>
                       <h3 className="text-3xl font-black uppercase tracking-tighter mb-6 leading-tight group-hover:text-red-600 transition-colors">
                         {item.title}
                       </h3>
                       <p className="text-sm text-gray-500 font-serif italic mb-10 leading-relaxed line-clamp-2">
                         "{item.problemStatement}"
                       </p>
                       <div className="flex items-center gap-2 group-hover:text-red-600 transition-colors">
                          <span className="text-xs uppercase tracking-widest font-black pb-1 border-b-2 border-black group-hover:border-red-600">DISMANTLE STUDY</span>
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { Rocket as RocketIcon } from 'lucide-react';
