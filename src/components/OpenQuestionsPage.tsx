import { useState } from 'react';
import { HelpCircle, Inbox, Send, CheckCircle2, Tag, Search, Filter, ArrowRight } from 'lucide-react';
import { useOpenQuestions } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';
import { OpenQuestion } from '../utils/storage';

export function OpenQuestionsPage() {
  useScrollReset();
  const questions = useOpenQuestions();
  const [activeStatus, setActiveStatus] = useState<'All' | string>('All');
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);

  const filteredQuestions = activeStatus === 'All' 
    ? questions 
    : questions.filter(q => q.status === activeStatus);

  const statuses = ['All', 'Exploring', 'In Progress', 'Answered'];

  const getStatusIcon = (status: string) => {
     switch (status) {
        case 'Exploring': return <Inbox className="w-5 h-5 text-blue-500" />;
        case 'In Progress': return <Send className="w-5 h-5 text-orange-500" />;
        case 'Answered': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
        default: return <HelpCircle className="w-5 h-5 text-gray-400" />;
     }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative bg-white overflow-hidden border-b-2 border-gray-100">
        <div className="absolute inset-0 pattern-grid-lg opacity-[0.03]"></div>
        <div 
          ref={heroRef}
          className="max-w-4xl mx-auto relative z-10 transition-all duration-1000"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(40px)' }}
        >
          <div className="text-center">
             <div className="inline-block p-4 border-2 border-black rounded-full mb-8">
                <HelpCircle className="w-12 h-12" />
             </div>
             <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-black mb-8 leading-none">
                OPEN <br />
                QUESTIONS.
             </h1>
             <p className="text-xl md:text-2xl text-gray-500 font-serif italic max-w-2xl mx-auto leading-relaxed">
                A public vault of research inquiries, intellectual curiosities, and systemic problems I'm currently dismantling.
             </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-16 pt-12 border-t-2 border-gray-100">
            {statuses.map(status => (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`px-8 py-3 uppercase tracking-widest text-xs font-bold border-2 transition-all ${
                  activeStatus === status ? 'bg-black text-white border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-white text-gray-400 border-gray-200 hover:border-black hover:text-black'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry List */}
      <section className="py-32 px-6 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-40 border-4 border-dashed border-gray-200 bg-white">
              <h3 className="uppercase tracking-[0.3em] text-gray-400 font-black text-2xl mb-4 leading-none">The Vault is Silent.</h3>
              <p className="text-xs text-gray-300 uppercase tracking-widest leading-relaxed">System is currently processing incoming inquiries.</p>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredQuestions.map((q, index) => (
                <div key={q.id} className="group bg-white border-4 border-black p-10 hover:shadow-[12px_12px_0px_0px_rgba(220,38,38,1)] transition-all relative overflow-hidden">
                   <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="shrink-0 flex items-center justify-center p-3 border-2 border-black group-hover:bg-black group-hover:text-white transition-colors">
                         {getStatusIcon(q.status)}
                      </div>
                      
                      <div className="flex-1">
                         <div className="flex items-center gap-4 mb-3">
                            <span className="text-[10px] uppercase tracking-widest font-black text-red-600 px-2 py-0.5 border border-red-600/20 group-hover:border-red-600/50">
                               LOG #{q.id.slice(0, 6)}
                            </span>
                            <span className="text-[10px] uppercase tracking-widest font-black bg-black text-white px-2 py-0.5">
                               {q.status}
                            </span>
                         </div>
                         
                         <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-6 leading-tight group-hover:text-red-600 transition-colors">
                           {q.question}
                         </h3>
                         
                         <p className="text-lg text-gray-600 font-serif leading-relaxed italic mb-8 border-l-4 border-gray-100 pl-8 group-hover:border-red-600 transition-all">
                           "{q.description}"
                         </p>
                         
                         <div className="flex flex-wrap gap-3 items-center">
                            <span className="text-[9px] uppercase tracking-[0.3em] font-black mr-4 text-gray-400">DOMAIN.NODES:</span>
                            {q.tags.map((tag, i) => (
                               <span key={i} className="flex items-center gap-1 px-3 py-1 bg-gray-50 border border-gray-200 uppercase tracking-widest text-[9px] font-bold group-hover:bg-white group-hover:border-black transition-all">
                                  <Tag className="w-3 h-3 text-red-600" /> {tag}
                               </span>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 px-6 bg-black text-white text-center">
         <div className="max-w-2xl mx-auto">
            <h4 className="text-[10px] uppercase tracking-[0.5em] font-black text-red-600 mb-8">CONTRIBUTE.INSIGHTS</h4>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-8 leading-none italic">
               HAVE A PERSPECTIVE ON ONE OF THESE?
            </h2>
            <div className="w-20 h-1 bg-white mx-auto mb-12"></div>
            <p className="text-lg md:text-xl text-gray-400 font-serif italic mb-12 leading-relaxed">
               Research is a collective endeavor. If you have data, theories, or counter-arguments for these open questions, reach out for collaboration.
            </p>
            <button className="px-12 py-5 bg-white text-black uppercase tracking-[0.4em] font-black hover:bg-red-600 hover:text-white transition-all group flex items-center gap-4 mx-auto">
               SEND PERSPECTIVE <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
         </div>
      </section>
    </div>
  );
}
