import { Trophy, Star, Award, Calendar, ExternalLink, ChevronRight } from 'lucide-react';
import { useAchievements } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';
import { Achievement } from '../utils/storage';

export function AchievementsPage() {
  useScrollReset();
  const achievements = useAchievements();
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);

  const featured = achievements.filter(a => a.isHighlighted);
  const others = achievements.filter(a => !a.isHighlighted);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative bg-red-600 overflow-hidden border-b-8 border-black">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-achv" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-achv)" />
          </svg>
        </div>
        
        <div 
          ref={heroRef}
          className="max-w-6xl mx-auto relative z-10 transition-all duration-1000"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(40px)' }}
        >
          <div className="max-w-3xl">
             <span className="inline-block px-4 py-1 bg-black text-white uppercase tracking-[0.4em] text-[10px] font-black mb-8">
               Honors & Recognition
            </span>
            <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-black mb-8 leading-none bg-white inline-block px-4 py-2">
              ACHIEVEMENTS.
            </h1>
            <p className="text-xl md:text-2xl text-white font-serif italic max-w-2xl leading-relaxed mt-4">
              A comprehensive log of academic milestones, professional awards, and scholarly recognitions earned throughout the journey.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      {featured.length > 0 && (
        <section className="py-24 px-6 bg-black text-white relative">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-red-600 mb-16 flex items-center gap-4">
               <span className="w-12 h-1 bg-red-600"></span> TOP HIGHLIGHTS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {featured.map((item, index) => (
                <div key={item.id} className="relative group border-2 border-red-600/30 p-10 hover:border-red-600 transition-all bg-zinc-900/50 backdrop-blur-sm">
                   <div className="absolute -top-6 -left-6 w-12 h-12 bg-red-600 flex items-center justify-center border-2 border-white rotate-12 group-hover:rotate-0 transition-transform">
                      <Star className="w-6 h-6 fill-white text-white" />
                   </div>
                   <div className="mb-6">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-gray-500 border border-gray-700 px-2 py-0.5 mb-4 inline-block">{item.date}</span>
                      <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 leading-tight">{item.title}</h3>
                      <p className="text-lg text-gray-400 font-serif italic mb-6 leading-relaxed line-clamp-3">{item.description}</p>
                   </div>
                   <div className="flex items-center justify-between pt-6 border-t border-zinc-800">
                      <span className="text-xs uppercase tracking-widest font-bold text-red-600">{item.issuer}</span>
                      {item.proofLink && (
                        <a href={item.proofLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-black hover:text-red-500 transition-colors">
                           Access Certificate <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                   </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* List Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
           <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-black mb-16 flex items-center gap-4">
              <span className="w-12 h-1 bg-black"></span> COMPLETE CHRONOLOGY
           </h2>
           
           {others.length === 0 && featured.length === 0 ? (
             <div className="text-center py-20 border-2 border-black border-dashed opacity-30">
                <p className="uppercase tracking-widest text-xs font-bold font-serif">Awaiting new recognitions...</p>
             </div>
           ) : (
             <div className="space-y-12">
               {others.map((item, index) => (
                 <div key={item.id} className="flex gap-8 group">
                    <div className="w-24 shrink-0 pt-2">
                       <span className="text-xl font-black uppercase tracking-tighter text-black border-b-4 border-red-600 block mb-2">{item.date}</span>
                       <span className="text-[9px] uppercase tracking-widest font-black text-gray-500 block leading-tight">{item.issuer}</span>
                    </div>
                    <div className="flex-1 pb-12 border-b-2 border-black last:border-0 group-hover:border-red-600 transition-colors">
                       <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 leading-none group-hover:text-red-600 transition-colors">{item.title}</h3>
                       <p className="text-gray-600 font-serif leading-relaxed italic text-sm">{item.description}</p>
                       {item.proofLink && (
                        <a href={item.proofLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-black border-b-2 border-black hover:border-red-600 hover:text-red-600 transition-all py-1">
                           VIEW RECORD <ChevronRight className="w-3 h-3" />
                        </a>
                      )}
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
