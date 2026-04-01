import { useState } from 'react';
import { ArrowLeft, Clock, Tag, Calendar, Share2 } from 'lucide-react';
import { useBlogs } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';
import { BlogPost } from '../utils/storage';

export function BlogsPage() {
  useScrollReset();
  const blogs = useBlogs().filter(b => b.published);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-white pt-24 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 uppercase tracking-widest text-xs font-bold mb-12 hover:text-red-600 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Articles
          </button>

          <article>
            <header className="mb-12 border-b-4 border-black pb-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-black text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
                  {selectedPost.date}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold text-gray-500">
                  <Clock className="w-3.5 h-3.5" /> {selectedPost.readTime}
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
                {selectedPost.title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 italic font-serif leading-relaxed uppercase tracking-tight">
                {selectedPost.subtitle}
              </p>
            </header>

            {selectedPost.coverImage && (
              <div className="mb-16 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] aspect-video overflow-hidden">
                <img src={selectedPost.coverImage} alt={selectedPost.title} className="w-full h-full object-cover" />
              </div>
            )}

            <div className="prose prose-xl max-w-none mb-16">
              <div className="font-serif leading-loose text-gray-800 whitespace-pre-wrap text-lg md:text-xl">
                {selectedPost.content}
              </div>
            </div>

            <footer className="pt-12 border-t-4 border-black flex flex-wrap items-center justify-between gap-8">
              <div className="flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, i) => (
                  <span key={i} className="flex items-center gap-1.5 px-4 py-2 border-2 border-black uppercase tracking-widest text-[10px] font-bold">
                    <Tag className="w-3 h-3" /> {tag}
                  </span>
                ))}
              </div>
              <button 
                className="flex items-center gap-2 px-6 py-3 bg-black text-white uppercase tracking-widest text-xs font-bold hover:bg-red-600 transition-colors"
                onClick={() => window.alert('Link copied to clipboard!')}
              >
                <Share2 className="w-4 h-4" /> Share Thought
              </button>
            </footer>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-6 relative bg-black overflow-hidden border-b-8 border-red-600">
         <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-blogs" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-blogs)" />
          </svg>
        </div>
        
        <div 
          ref={heroRef}
          className="max-w-6xl mx-auto relative z-10 transition-all duration-1000"
          style={{ opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(40px)' }}
        >
          <span className="inline-block px-4 py-1 bg-red-600 text-white uppercase tracking-[0.4em] text-[10px] font-black mb-8">
            Perspective Repository
          </span>
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-white mb-8 border-l-8 border-white pl-8">
            Blogs & <br />
            Deep Thoughts
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl font-serif italic">
            A curated collection of research insights, design philosophies, and academic explorations.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {blogs.length === 0 ? (
            <div className="text-center py-40 border-4 border-dashed border-gray-200">
              <h3 className="uppercase tracking-[0.3em] text-gray-400 font-bold">Thoughts are currently being compiled.</h3>
              <p className="text-xs text-gray-400 uppercase tracking-widest mt-4">Check back soon for latest insights.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {blogs.map((post, index) => (
                <div 
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="group cursor-pointer border-4 border-black p-0 overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
                >
                   {post.coverImage && (
                     <div className="h-48 border-b-4 border-black overflow-hidden relative">
                        <img 
                          src={post.coverImage} 
                          alt={post.title} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                     </div>
                   )}
                   <div className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-red-600">{post.date}</span>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{post.readTime}</span>
                      </div>
                      <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 leading-tight group-hover:text-red-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-3 font-serif mb-6 leading-relaxed italic">
                        {post.subtitle}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {post.tags.slice(0, 2).map((tag, i) => (
                          <span key={i} className="text-[9px] uppercase tracking-widest border-2 border-black px-2 py-0.5 font-bold">
                            {tag}
                          </span>
                        ))}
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
