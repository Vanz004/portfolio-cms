import { useAboutContent } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function AboutSection() {
  const content = useAboutContent();
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollReveal(0);
  const { elementRef: imageRef, isVisible: imageVisible } = useScrollReveal(200);
  const { elementRef: quoteRef, isVisible: quoteVisible } = useScrollReveal(300);
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollReveal(400);

  return (
    <section id="about" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div 
            ref={imageRef}
            className="order-2 lg:order-1 transition-all duration-1000 ease-in-out"
            style={{
              opacity: imageVisible ? 1 : 0,
              transform: imageVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <div className="w-full aspect-[3/4] bg-black rounded-sm"></div>
          </div>
          
          {/* Content Side */}
          <div className="order-1 lg:order-2 space-y-8">
            <div
              ref={headerRef}
              className="transition-all duration-1000 ease-in-out"
              style={{
                opacity: headerVisible ? 1 : 0,
                transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
              }}
            >
              <h2 className="text-5xl md:text-6xl uppercase tracking-tight text-black mb-4">
                About
              </h2>
              <div className="w-20 h-1 bg-black mb-8"></div>
            </div>
            
            <blockquote 
              ref={quoteRef}
              className="text-2xl md:text-3xl text-black font-light italic border-l-4 border-black pl-6 transition-all duration-1000 ease-in-out"
              style={{
                opacity: quoteVisible ? 1 : 0,
                transform: quoteVisible ? 'translateY(0)' : 'translateY(25px)',
              }}
            >
              "{content.aboutQuote}"
            </blockquote>
            
            <div 
              ref={contentRef}
              className="space-y-6 text-lg text-gray-700 leading-relaxed transition-all duration-1000 ease-in-out"
              style={{
                opacity: contentVisible ? 1 : 0,
                transform: contentVisible ? 'translateY(0)' : 'translateY(25px)',
              }}
            >
              <p>{content.aboutParagraph1}</p>
              <p>{content.aboutParagraph2}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}