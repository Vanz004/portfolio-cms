import { useExperiences } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';

export function WorkExperiencePage() {
  useScrollReset(); // Enforce scroll to top on mount
  const experienceData = useExperiences();
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative bg-black overflow-hidden">
        {/* Background Design - Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-experience" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-experience)" />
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
          className="max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000 ease-in-out"
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <h1 className="text-5xl md:text-6xl uppercase tracking-tight text-white mb-6">My Work Experience</h1>
          <div className="w-20 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            [Brief overview of your professional journey and career progression]
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-red-600 h-full" />
            
            {/* Timeline items */}
            {experienceData.map((item, index) => {
              const { elementRef: yearRef, isVisible: yearVisible } = useScrollReveal(150 * index);
              const { elementRef: contentRef, isVisible: contentVisible } = useScrollReveal(150 * index + 100);
              
              return (
                <div key={index} className="relative mb-32 last:mb-0">
                  {/* Year marker */}
                  <div 
                    ref={yearRef}
                    className="flex justify-center mb-16 transition-all duration-1000 ease-in-out"
                    style={{
                      opacity: yearVisible ? 1 : 0,
                      transform: yearVisible ? 'translateY(0)' : 'translateY(30px)',
                    }}
                  >
                    <div className="relative z-10 bg-white px-12">
                      <div className="text-5xl md:text-6xl uppercase tracking-tight text-black">
                        {item.years}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div 
                    ref={contentRef}
                    className="grid grid-cols-2 gap-16 items-center transition-all duration-1000 ease-in-out"
                    style={{
                      opacity: contentVisible ? 1 : 0,
                      transform: contentVisible ? 'translateY(0)' : 'translateY(30px)',
                    }}
                  >
                    {/* Left side - alternating between content and image */}
                    {index % 2 === 0 ? (
                      <>
                        {/* Content on left */}
                        <div className="text-right pr-16">
                          <div className="inline-block text-left max-w-lg">
                            <h3 className="text-3xl uppercase tracking-tight text-black mb-6">{item.institute}</h3>
                            <div className="space-y-4 text-gray-700">
                              <p className="text-lg"><span className="uppercase tracking-wide text-sm text-black">Position:</span><br/>{item.position}</p>
                              <p className="text-lg"><span className="uppercase tracking-wide text-sm text-black">Courses Taught:</span><br/>{item.courses}</p>
                              <p className="text-gray-600 mt-6 leading-relaxed">{item.workDone}</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Image on right */}
                        <div className="pl-16">
                          <div className="w-full aspect-[4/3] bg-black" />
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Image on left */}
                        <div className="text-right pr-16">
                          <div className="w-full aspect-[4/3] bg-black" />
                        </div>
                        
                        {/* Content on right */}
                        <div className="pl-16">
                          <div className="max-w-lg">
                            <h3 className="text-3xl uppercase tracking-tight text-black mb-6">{item.institute}</h3>
                            <div className="space-y-4 text-gray-700">
                              <p className="text-lg"><span className="uppercase tracking-wide text-sm text-black">Position:</span><br/>{item.position}</p>
                              <p className="text-lg"><span className="uppercase tracking-wide text-sm text-black">Courses Taught:</span><br/>{item.courses}</p>
                              <p className="text-gray-600 mt-6 leading-relaxed">{item.workDone}</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}