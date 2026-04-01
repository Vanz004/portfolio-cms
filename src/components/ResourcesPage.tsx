import { useState } from 'react';
import { Download, ExternalLink, Library, FileText, Tool, Database, Video, Search } from 'lucide-react';
import { useResources } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';
import { ResourceMaterial } from '../utils/storage';

export function ResourcesPage() {
  useScrollReset();
  const resources = useResources();
  const [activeType, setActiveType] = useState<'All' | string>('All');
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);

  const filteredResources = activeType === 'All' 
    ? resources 
    : resources.filter(r => r.type === activeType);

  const types = ['All', 'Article', 'PDF', 'Tool', 'Dataset', 'Video'];

  const getIcon = (type: string) => {
    switch (type) {
      case 'PDF': return <FileText className="w-5 h-5 text-red-600" />;
      case 'Tool': return <div className="p-1 px-[0.3em] border-2 border-black font-black text-xs text-red-600 uppercase tracking-tighter">EXE</div>;
      case 'Dataset': return <Database className="w-5 h-5 text-red-600" />;
      case 'Video': return <Video className="w-5 h-5 text-red-600" />;
      default: return <ExternalLink className="w-5 h-5 text-red-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative bg-white border-b-8 border-black">
        <div className="absolute inset-0 pattern-grid-xl opacity-5"></div>
        <div 
          ref={heroRef}
          className="max-w-6xl mx-auto relative z-10 transition-all duration-1000"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(40px)' }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="flex-1">
               <span className="inline-block px-4 py-1 border-2 border-black uppercase tracking-[0.4em] text-[10px] font-black mb-8">
                Repository 0.2
              </span>
              <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-black mb-8 leading-none">
                Resource <br />
                Materials
              </h1>
              <div className="w-40 h-2 bg-red-600"></div>
            </div>
            <div className="flex-1 max-w-sm">
               <p className="text-xl text-gray-700 font-serif italic mb-6">
                Scholarly assets, research datasets, and technical toolsets for the academic community.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-12 border-t-2 border-black border-dashed">
            {types.map(type => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`px-6 py-2 uppercase tracking-widest text-xs font-bold border-2 border-black transition-all ${
                  activeType === type ? 'bg-black text-white' : 'hover:bg-gray-100'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resource List */}
      <section className="py-32 px-6 bg-[#f7f7f7]">
        <div className="max-w-6xl mx-auto">
          {filteredResources.length === 0 ? (
            <div className="text-center py-40 bg-white border-4 border-black">
              <h3 className="uppercase tracking-[0.3em] text-black font-black text-2xl mb-4">No Materials Found.</h3>
              <p className="text-xs text-gray-400 uppercase tracking-widest">Select a different category or wait for upcoming uploads.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredResources.map((item, index) => (
                <div key={item.id} className="group bg-white border-4 border-black p-8 hover:bg-black hover:text-white transition-all flex gap-8 items-start relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-5 bg-black group-hover:bg-white">
                      <Library className="w-[100px] h-[100px] -rotate-12 translate-x-12 translate-y-8" />
                   </div>
                   
                   <div className="shrink-0 pt-1">
                      {getIcon(item.type)}
                   </div>
                   
                   <div className="relative z-10 flex-1">
                      <div className="flex items-center gap-2 mb-3">
                         <span className="text-[10px] uppercase tracking-widest font-bold text-red-600 group-hover:text-red-400">{item.type}</span>
                         <span className="text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-gray-500">· ID: {item.id.slice(0, 8)}</span>
                      </div>
                      <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 leading-none group-hover:text-white transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 group-hover:text-gray-300 font-serif mb-8 leading-relaxed italic line-clamp-2">
                        {item.description}
                      </p>
                      
                      <a 
                        href={item.linkOrFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-6 py-3 bg-black text-white group-hover:bg-red-600 border-2 border-black group-hover:border-white uppercase tracking-widest text-[10px] font-bold transition-all hover:scale-105 active:scale-95"
                      >
                        {item.type === 'PDF' || item.type === 'Dataset' ? <Download className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                        Access Asset
                      </a>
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
