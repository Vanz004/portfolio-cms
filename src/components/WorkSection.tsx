import { useProjects } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface WorkSectionProps {
  onNavigate?: (page: string) => void;
}

export function WorkSection({ onNavigate }: WorkSectionProps) {
  const projects = useProjects();
  const { elementRef: headerRef, isVisible: headerVisible } = useScrollReveal(0);
  const { elementRef: buttonRef, isVisible: buttonVisible } = useScrollReveal(600);

  return (
    <section id="work" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div 
          ref={headerRef}
          className="mb-20 transition-all duration-1000 ease-in-out"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <h2 className="text-5xl md:text-6xl uppercase tracking-tight text-black mb-4">
            Selected Work
          </h2>
          <div className="w-20 h-1 bg-black"></div>
        </div>
        
        <div className="space-y-32">
          {projects.slice(0, 3).map((project, index) => {
            const { elementRef, isVisible } = useScrollReveal(200 * index);
            
            return (
              <div 
                key={project.id} 
                ref={elementRef}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''} transition-all duration-1000 ease-in-out`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                }}
              >
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="w-full aspect-[4/3] bg-black rounded-lg overflow-hidden">
                    {/* Placeholder for project image */}
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''} space-y-4`}>
                  <h3 className="text-3xl md:text-4xl uppercase tracking-tight text-black">{project.projectName}</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">{project.description}</p>
                  <p className="text-gray-600">{project.techStack}</p>
                  <a href="#" className="inline-block mt-6 px-8 py-4 bg-white text-black border-2 border-black rounded-lg uppercase tracking-wide text-sm hover:bg-black hover:text-white transition-colors">
                    View Project
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        
        <div 
          ref={buttonRef}
          className="text-center mt-20 transition-all duration-1000 ease-in-out"
          style={{
            opacity: buttonVisible ? 1 : 0,
            transform: buttonVisible ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <button 
            onClick={() => {
              // Navigate to journals page (scroll reset handled by App.tsx)
              onNavigate?.('journals');
            }}
            className="text-black border-b-2 border-black pb-1 hover:opacity-60 transition-opacity text-lg cursor-pointer"
          >
            View All Work →
          </button>
        </div>
      </div>
    </section>
  );
}