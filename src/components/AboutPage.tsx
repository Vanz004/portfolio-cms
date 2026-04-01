import { Mail, Phone, MapPin, Download, Linkedin, Github } from 'lucide-react';
import { useAboutContent } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';

export function AboutPage() {
  useScrollReset(); // Enforce scroll to top on mount
  const content = useAboutContent();
  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);
  const { elementRef: bioRef, isVisible: bioVisible } = useScrollReveal(0);
  const { elementRef: contactRef, isVisible: contactVisible } = useScrollReveal(200);
  const { elementRef: cvRef, isVisible: cvVisible } = useScrollReveal(300);
  const { elementRef: interestsRef, isVisible: interestsVisible } = useScrollReveal(400);
  const { elementRef: hoursRef, isVisible: hoursVisible } = useScrollReveal(500);
  const { elementRef: educationRef, isVisible: educationVisible } = useScrollReveal(600);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative bg-black overflow-hidden">
        {/* Background Design - Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-about" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-about)" />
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
          <h1 className="text-5xl md:text-6xl uppercase tracking-tight text-white mb-6">About Me</h1>
          <div className="w-20 h-1 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light">
            Learn more about my background, expertise, and how to get in touch
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Bio Section */}
          <div 
            ref={bioRef}
            className="mb-20 transition-all duration-1000 ease-in-out"
            style={{
              opacity: bioVisible ? 1 : 0,
              transform: bioVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">Biography</h2>
              <div className="w-20 h-1 bg-black"></div>
            </div>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed pl-8">
              <p>{content.bioParagraph1}</p>
              <p>{content.bioParagraph2}</p>
              <p>{content.bioParagraph3}</p>
            </div>
          </div>

          {/* Contact Information */}
          <div 
            ref={contactRef}
            className="mb-20 transition-all duration-1000 ease-in-out"
            style={{
              opacity: contactVisible ? 1 : 0,
              transform: contactVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">Contact Information</h2>
              <div className="w-20 h-1 bg-black"></div>
            </div>
            <div className="border-2 border-black p-8 bg-white">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-black mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-black uppercase tracking-wide text-sm mb-2">Email</div>
                    <a href={`mailto:${content.email}`} className="text-gray-700 hover:text-black text-lg">
                      {content.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-black mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-black uppercase tracking-wide text-sm mb-2">Phone</div>
                    <a href={`tel:${content.phone}`} className="text-gray-700 hover:text-black text-lg">
                      {content.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-black mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-black uppercase tracking-wide text-sm mb-2">Office Address</div>
                    <div className="text-gray-700 whitespace-pre-line text-lg">
                      {content.officeAddress}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <div className="text-black uppercase tracking-wide text-sm mb-3">Social Links</div>
                    <div className="flex gap-4">
                      <a 
                        href={content.linkedinUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="border-2 border-black p-3 hover:bg-black hover:text-white transition-colors"
                      >
                        <Linkedin className="w-6 h-6" />
                      </a>
                      <a 
                        href={content.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="border-2 border-black p-3 hover:bg-black hover:text-white transition-colors"
                      >
                        <Github className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Resume/CV Section */}
          <div 
            ref={cvRef}
            className="mb-20 transition-all duration-1000 ease-in-out"
            style={{
              opacity: cvVisible ? 1 : 0,
              transform: cvVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">Curriculum Vitae</h2>
              <div className="w-20 h-1 bg-black"></div>
            </div>
            <div className="pl-8">
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Download my complete CV to learn more about my academic background, research contributions, publications, and professional experience.
              </p>
              <button className="flex items-center gap-3 bg-white text-black border-2 border-black px-8 py-4 hover:bg-black hover:text-white transition-colors uppercase tracking-wide text-sm">
                <Download className="w-5 h-5" />
                Download CV (PDF)
              </button>
            </div>
          </div>

          {/* Research Interests */}
          <div 
            ref={interestsRef}
            className="mb-20 transition-all duration-1000 ease-in-out"
            style={{
              opacity: interestsVisible ? 1 : 0,
              transform: interestsVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">Research Interests</h2>
              <div className="w-20 h-1 bg-black"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {content.researchInterests.map((interest, index) => (
                <div 
                  key={index}
                  className="border-2 border-black px-6 py-4 text-black uppercase tracking-wide text-sm hover:bg-black hover:text-white transition-colors"
                >
                  {interest}
                </div>
              ))}
            </div>
          </div>

          {/* Office Hours */}
          <div 
            ref={hoursRef}
            className="mb-20 transition-all duration-1000 ease-in-out"
            style={{
              opacity: hoursVisible ? 1 : 0,
              transform: hoursVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">Office Hours</h2>
              <div className="w-20 h-1 bg-black"></div>
            </div>
            <div className="border-2 border-black p-8 bg-white">
              <div className="space-y-4 text-lg">
                {content.officeHours.map((hour, index) => (
                  <div key={index} className="flex items-center gap-6">
                    <span className="uppercase tracking-wide text-sm text-black w-32">{hour.day}:</span>
                    <span className="text-gray-700">{hour.time}</span>
                  </div>
                ))}
                <div className="mt-6 pt-6 border-t-2 border-black text-gray-700">
                  Please email in advance to schedule an appointment outside of regular office hours.
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div 
            ref={educationRef}
            className="transition-all duration-1000 ease-in-out"
            style={{
              opacity: educationVisible ? 1 : 0,
              transform: educationVisible ? 'translateY(0)' : 'translateY(30px)',
            }}
          >
            <div className="mb-12">
              <h2 className="text-4xl md:text-5xl uppercase tracking-tight text-black mb-4">Education</h2>
              <div className="w-20 h-1 bg-black"></div>
            </div>
            <div className="space-y-12 pl-8">
              {content.education.map((edu, index) => (
                <div 
                  key={edu.id} 
                  className="space-y-3"
                >
                  <h3 className="text-2xl uppercase tracking-tight text-black">{edu.degree} in {edu.field}</h3>
                  <div className="text-lg text-gray-700">{edu.university}</div>
                  <div className="uppercase tracking-wide text-sm text-gray-600">{edu.yearStart} - {edu.yearEnd}</div>
                  {edu.details && (
                    <p className="text-gray-700 leading-relaxed pt-2">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}