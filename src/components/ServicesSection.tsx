import { BookOpen, Microscope, Users, Award, FileText, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const servicesData = [
  {
    icon: 'BookOpen',
    title: 'Research Area 1',
    description: '[Brief description of your first area of expertise and research focus]'
  },
  {
    icon: 'Microscope',
    title: 'Research Area 2',
    description: '[Brief description of your second area of expertise and research focus]'
  },
  {
    icon: 'Users',
    title: 'Research Area 3',
    description: '[Brief description of your third area of expertise and research focus]'
  },
  {
    icon: 'Award',
    title: 'Research Area 4',
    description: '[Brief description of your fourth area of expertise and research focus]'
  },
  {
    icon: 'FileText',
    title: 'Research Area 5',
    description: '[Brief description of your fifth area of expertise and research focus]'
  },
  {
    icon: 'GraduationCap',
    title: 'Research Area 6',
    description: '[Brief description of your sixth area of expertise and research focus]'
  }
];

export function ServicesSection() {
  const iconMap: Record<string, any> = {
    BookOpen,
    Microscope,
    Users,
    Award,
    FileText,
    GraduationCap,
  };

  const { elementRef: headerRef, isVisible: headerVisible } = useScrollReveal(0);

  return (
    <section className="py-32 px-6 bg-white">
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
            Expertise
          </h2>
          <div className="w-20 h-1 bg-black"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-black">
          {servicesData.map((service, index) => {
            const Icon = iconMap[service.icon];
            const { elementRef, isVisible } = useScrollReveal(100 * index);
            
            return (
              <div 
                key={index} 
                ref={elementRef}
                className="p-8 border-r border-b border-black hover:bg-white transition-all duration-1000 ease-in-out group"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(25px)',
                }}
              >
                <div className="mb-6">
                  <Icon className="w-10 h-10 text-black" />
                </div>
                <h3 className="text-2xl uppercase tracking-tight text-black mb-4">{service.title}</h3>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}