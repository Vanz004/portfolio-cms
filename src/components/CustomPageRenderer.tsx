import { CustomPage, PageBlock } from '../utils/storage';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { ServicesSection } from './ServicesSection';
import { ContactSection } from './ContactSection';

// Note: To match existing UI we create variants of sections that take custom props
// Since existing sections are tightly coupled to hooks, we'll build custom lightweight versions for the renderer
// matching the tailwind classes exactly.

interface CustomPageRendererProps {
  page: CustomPage;
}

export function CustomPageRenderer({ page }: CustomPageRendererProps) {
  return (
    <div className="bg-white min-h-screen pt-32">
       {/* Explicit pt-32 to account for Fixed Navbar */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h1 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">
          {page.title}
        </h1>
        <div className="w-20 h-1 bg-black"></div>
      </div>

      {page.blocks.map((block, index) => (
        <BlockRenderer key={block.id} block={block} index={index} />
      ))}
    </div>
  );
}

function BlockRenderer({ block, index }: { block: PageBlock; index: number }) {
  const isEven = index % 2 === 0;

  switch (block.type) {
    case 'hero':
      return (
        <section className={`py-20 px-6 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto flex flex-col items-start">
            <h2 className="text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter text-black leading-[0.9] mb-8">
              {block.content.title}
            </h2>
            <div className="w-32 h-2 bg-black mb-8"></div>
            <p className="text-xl md:text-2xl text-gray-700 max-w-2xl leading-relaxed">
              {block.content.subtitle}
            </p>
          </div>
        </section>
      );
    
    case 'text':
      return (
             <section className={`py-16 px-6 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-4xl mx-auto">
             <h3 className="text-3xl md:text-4xl uppercase tracking-tight text-black mb-6">
                {block.content.heading}
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                {block.content.text}
              </p>
          </div>
        </section>
      );
      
    case 'image':
      return (
         <section className={`py-12 px-6 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-5xl mx-auto">
             <img 
               src={block.content.url} 
               alt={block.content.caption || 'Custom Image'} 
               className="w-full h-auto object-cover border-2 border-black"
             />
             {block.content.caption && (
               <p className="text-sm text-gray-500 mt-3 uppercase tracking-wide text-center">
                 {block.content.caption}
               </p>
             )}
          </div>
        </section>
      );

    case 'about':
      return (
        <section className={`py-24 px-6 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div className="order-2 lg:order-1">
                 <div className="w-full aspect-[4/3] bg-black"></div>
               </div>
               <div className="order-1 lg:order-2 space-y-8">
                 <blockquote className="text-2xl md:text-3xl text-black font-light italic border-l-4 border-black pl-6">
                   "{block.content.quote}"
                 </blockquote>
                 <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-wrap">
                   {block.content.text}
                 </p>
               </div>
            </div>
          </div>
        </section>
      );

    case 'contact':
       return (
        <section className={`py-24 px-6 bg-black text-white relative overflow-hidden`}>
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div>
                <h2 className="text-5xl md:text-7xl uppercase tracking-tighter mb-8 text-white">
                  {block.content.title}
                </h2>
                <div className="w-24 h-1 bg-white mb-8"></div>
                <p className="text-2xl font-light text-gray-300">
                  {block.content.message}
                </p>
             </div>
             <div className="flex justify-end">
                <a href="mailto:hello@example.com" className="inline-flex items-center justify-center px-12 py-6 bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-colors uppercase tracking-widest text-sm group">
                  Reach Out
                  <span className="ml-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">→</span>
                </a>
             </div>
          </div>
        </section>
      );

    case 'services':
      const items = block.content.items?.split('\n').filter(Boolean) || [];
      return (
        <section className={`py-24 px-6 ${isEven ? 'bg-gray-50' : 'bg-white'}`}>
           <div className="max-w-7xl mx-auto">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
               <div className="lg:col-span-1">
                  <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">
                    {block.content.title}
                  </h2>
                  <div className="w-20 h-1 bg-black"></div>
               </div>
               <div className="lg:col-span-2">
                 <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
                    {items.map((item: string, i: number) => (
                      <div key={i} className="group cursor-pointer">
                        <div className="flex items-center justify-between border-b-2 border-black py-4">
                          <span className="text-xl text-black group-hover:text-red-600 transition-colors uppercase tracking-wide">
                            {item}
                          </span>
                          <span className="text-black group-hover:text-red-600 group-hover:translate-x-2 transition-all">
                            →
                          </span>
                        </div>
                      </div>
                    ))}
                 </div>
               </div>
             </div>
           </div>
        </section>
      );

    default:
      return null;
  }
}
