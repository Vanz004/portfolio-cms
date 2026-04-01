import { useState } from 'react';
import { X } from 'lucide-react';
import { useProjects } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useScrollReset } from '../hooks/useScrollReset';

export function OpenProjectsPage() {
  useScrollReset(); // Enforce scroll to top on mount
  const projectsData = useProjects();
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string>('');

  const { elementRef: heroRef, isVisible: heroVisible } = useScrollReveal(0);
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollReveal(0);

  const handleApplyClick = (projectName: string) => {
    setSelectedProject(projectName);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative bg-black overflow-hidden">
        {/* Background Design - Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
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
          <h1 className="text-5xl md:text-6xl uppercase tracking-tight text-white mb-6">Open Projects and Research Opportunities</h1>
          <div className="w-20 h-1 bg-white mx-auto"></div>
        </div>
      </section>

      {/* Projects List Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          {projectsData.map((project, index) => {
            const { elementRef, isVisible } = useScrollReveal(150 * index);
            
            return (
              <div 
                key={project.projectName}
                ref={elementRef}
                className="flex items-start gap-8 transition-all duration-1000 ease-in-out"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                }}
              >
                {/* Project Details */}
                <div className="flex-1">
                  <h3 className="text-3xl uppercase tracking-tight mb-2">{project.projectName}</h3>
                  <div className="text-sm uppercase tracking-wide opacity-60 mb-4 whitespace-pre-line">
                    {project.dateRange}
                  </div>
                  <p className="text-lg mb-4 leading-relaxed opacity-90">
                    {project.description}
                  </p>
                  <div className="flex items-start gap-2">
                    <span className="uppercase tracking-wide text-sm flex-shrink-0">Tech Stack:</span>
                    <span className="opacity-80">{project.techStack}</span>
                  </div>
                </div>

                {/* Apply Button */}
                <div className="flex-shrink-0">
                  <button
                    onClick={() => handleApplyClick(project.projectName)}
                    className="bg-white text-black border-2 border-black px-8 py-4 uppercase tracking-wide text-sm hover:bg-black hover:text-white transition-colors whitespace-nowrap"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Application Modal */}
      {showModal && selectedProject !== '' && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-6">
          <div className="bg-white border-4 border-black max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-8 border-b-2 border-black">
              <h2 className="text-3xl uppercase tracking-tight text-black">Apply for {selectedProject}</h2>
              <button
                onClick={closeModal}
                className="text-black hover:opacity-60 transition-opacity"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-black mb-2 uppercase tracking-wide text-sm">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-0 focus:border-black"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-black mb-2 uppercase tracking-wide text-sm">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-0 focus:border-black"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-black mb-2 uppercase tracking-wide text-sm">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-0 focus:border-black"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block text-black mb-2 uppercase tracking-wide text-sm">Resume/CV</label>
                  <input
                    type="file"
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-0 focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-black mb-2 uppercase tracking-wide text-sm">Why are you interested in this project?</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-0 focus:border-black resize-none"
                    placeholder="Tell us about your interest and relevant experience..."
                  />
                </div>

                <div>
                  <label className="block text-black mb-2 uppercase tracking-wide text-sm">Relevant Skills & Experience</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-black focus:outline-none focus:ring-0 focus:border-black resize-none"
                    placeholder="Describe your technical skills and relevant experience..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-black text-white py-4 border-2 border-black hover:bg-white hover:text-black transition-colors uppercase tracking-wide"
                  >
                    Submit Application
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-8 py-4 border-2 border-black text-black hover:bg-black hover:text-white transition-colors uppercase tracking-wide"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}