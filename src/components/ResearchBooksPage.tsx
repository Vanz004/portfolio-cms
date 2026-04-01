import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { useBooks, useResearchInterests } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';

export function ResearchBooksPage() {
  useScrollReset(); // Enforce scroll to top on mount
  const booksData = useBooks();
  const researchInterests = useResearchInterests();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [showAllBooks, setShowAllBooks] = useState(false);

  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);
  const { elementRef: booksHeaderRef, isVisible: booksHeaderVisible } = useScrollReveal(0);
  const { elementRef: booksGridRef, isVisible: booksGridVisible } = useScrollReveal(200);
  const { elementRef: interestsHeaderRef, isVisible: interestsHeaderVisible } = useScrollReveal(0);

  const displayedBooks = showAllBooks ? booksData : booksData.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative bg-black overflow-hidden">
        {/* Background Design - Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-research" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-research)" />
          </svg>
        </div>

        {/* Flowing Curved Lines */}
        <div className="absolute inset-0">
          <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            {/* Top flowing curves */}
            <path d="M -100 100 Q 200 80, 400 120 T 800 100 T 1200 80" fill="none" stroke="white" strokeWidth="1.5" opacity="0.3"/>
            <path d="M -100 130 Q 200 110, 400 150 T 800 130 T 1200 110" fill="none" stroke="white" strokeWidth="1.5" opacity="0.25"/>
            <path d="M -100 160 Q 200 140, 400 180 T 800 160 T 1200 140" fill="none" stroke="white" strokeWidth="1.5" opacity="0.2"/>
            
            {/* Left side curves */}
            <path d="M 50 -50 Q 80 150, 120 300 T 150 600 T 180 900" fill="none" stroke="white" strokeWidth="2" opacity="0.35"/>
            <path d="M 120 -50 Q 150 150, 190 300 T 220 600 T 250 900" fill="none" stroke="white" strokeWidth="2" opacity="0.3"/>
            <path d="M 190 -50 Q 220 150, 260 300 T 290 600 T 320 900" fill="none" stroke="white" strokeWidth="2" opacity="0.25"/>
            
            {/* Right side flowing curves */}
            <path d="M 1300 200 Q 1050 250, 900 350 T 700 550 T 600 750" fill="none" stroke="white" strokeWidth="2" opacity="0.35"/>
            <path d="M 1300 280 Q 1050 330, 900 430 T 700 630 T 600 830" fill="none" stroke="white" strokeWidth="2" opacity="0.3"/>
            <path d="M 1300 360 Q 1050 410, 900 510 T 700 710 T 600 910" fill="none" stroke="white" strokeWidth="2" opacity="0.25"/>
            
            {/* Bottom curved patterns */}
            <path d="M -100 700 Q 150 680, 350 720 T 700 700 T 1050 680 T 1400 700" fill="none" stroke="white" strokeWidth="1.5" opacity="0.3"/>
            <path d="M -100 750 Q 150 730, 350 770 T 700 750 T 1050 730 T 1400 750" fill="none" stroke="white" strokeWidth="1.5" opacity="0.25"/>
            <path d="M -100 800 Q 150 780, 350 820 T 700 800 T 1050 780 T 1400 800" fill="none" stroke="white" strokeWidth="1.5" opacity="0.2"/>
            
            {/* Center organic shapes */}
            <path d="M 500 300 Q 600 350, 700 300 Q 800 250, 900 300 T 1000 400" fill="none" stroke="white" strokeWidth="2" opacity="0.3"/>
            <path d="M 520 340 Q 620 390, 720 340 Q 820 290, 920 340 T 1020 440" fill="none" stroke="white" strokeWidth="2" opacity="0.25"/>
            
            {/* Additional curved lines for depth */}
            <ellipse cx="800" cy="400" rx="180" ry="200" fill="none" stroke="white" strokeWidth="1.5" opacity="0.25"/>
            <ellipse cx="800" cy="400" rx="220" ry="240" fill="none" stroke="white" strokeWidth="1.5" opacity="0.2"/>
            <ellipse cx="800" cy="400" rx="260" ry="280" fill="none" stroke="white" strokeWidth="1.5" opacity="0.15"/>
          </svg>
        </div>

        {/* Small accent dots */}
        <div className="absolute inset-0">
          <div className="absolute top-[35%] left-[45%] w-2 h-2 bg-white rounded-full opacity-80"></div>
          <div className="absolute top-[60%] left-[25%] w-2 h-2 bg-white rounded-full opacity-80"></div>
          <div className="absolute top-[45%] right-[30%] w-2 h-2 bg-white rounded-full opacity-80"></div>
          <div className="absolute bottom-[35%] right-[20%] w-1.5 h-1.5 bg-white rounded-full opacity-60"></div>
          <div className="absolute top-[25%] left-[70%] w-1.5 h-1.5 bg-white rounded-full opacity-60"></div>
        </div>

        {/* Content */}
        <div 
          ref={heroRef}
          className="max-w-7xl mx-auto text-center relative z-10 transition-all duration-1000 ease-in-out"
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <h1 className="text-5xl md:text-6xl uppercase tracking-tight text-white mb-6">Research Interest and Publications</h1>
          <div className="w-20 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-white opacity-80 text-sm max-w-3xl mx-auto">
            [Brief overview of your research interests and published work]
          </p>
        </div>
      </section>

      {/* Books Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div 
            ref={booksHeaderRef}
            className="mb-20 text-center transition-all duration-1000 ease-in-out"
            style={{
              opacity: booksHeaderVisible ? 1 : 0,
              transform: booksHeaderVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-6">Publications and Books</h2>
            <div className="w-20 h-1 bg-black mx-auto"></div>
          </div>
          
          <div 
            ref={booksGridRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 transition-all duration-1000 ease-in-out"
            style={{
              opacity: booksGridVisible ? 1 : 0,
              transform: booksGridVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            {displayedBooks.map((book, index) => (
              <div key={index} className="flex flex-col bg-white border-2 border-black overflow-hidden hover:shadow-2xl transition-shadow">
                {/* Image Placeholder */}
                <div className="w-full aspect-[3/4] bg-black" />
                
                {/* Book Info */}
                <div className="flex-1 p-6">
                  <h3 className="text-2xl uppercase tracking-tight text-black mb-2">{book.title}</h3>
                  <p className="text-gray-600 mb-6 uppercase text-sm tracking-wide">{book.year}</p>
                  <a 
                    href={book.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black border-2 border-black uppercase tracking-wide text-sm hover:bg-black hover:text-white transition-colors"
                  >
                    <span>View PDF</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Show More Button */}
          {booksData.length > 3 && (
            <div className="flex justify-center">
              <button
                onClick={() => setShowAllBooks(!showAllBooks)}
                className="flex items-center gap-2 px-8 py-4 bg-white text-black border-2 border-black uppercase tracking-wide text-sm hover:bg-black hover:text-white transition-colors"
              >
                <span>{showAllBooks ? 'Show Less' : 'Show More'}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${showAllBooks ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Research Interests Section (Black Background) */}
      <section className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div 
            ref={interestsHeaderRef}
            className="mb-20 text-center transition-all duration-1000 ease-in-out"
            style={{
              opacity: interestsHeaderVisible ? 1 : 0,
              transform: interestsHeaderVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-white mb-6">Research Interest</h2>
            <div className="w-20 h-1 bg-white mx-auto"></div>
          </div>
          
          <div className="space-y-0 border-t-2 border-white">
            {researchInterests.map((interest, index) => {
              const { elementRef, isVisible } = useScrollReveal(100 * index);
              
              return (
                <div 
                  key={index} 
                  ref={elementRef}
                  className="border-b-2 border-white transition-all duration-1000 ease-in-out"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? 'translateY(0)' : 'translateY(25px)',
                  }}
                >
                  <button
                    onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    className="w-full flex items-center justify-between py-8 text-left group"
                  >
                    <span className="text-2xl md:text-3xl uppercase tracking-tight text-white group-hover:opacity-60 transition-opacity">
                      {interest.title}
                    </span>
                    <ChevronDown 
                      className={`w-6 h-6 text-white transition-transform ${
                        expandedIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {expandedIndex === index && (
                    <div className="pb-8 pr-12">
                      <p className="text-lg text-gray-300 leading-relaxed">
                        {interest.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}