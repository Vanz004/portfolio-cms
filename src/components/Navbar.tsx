import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { storage, SectionVisibility } from '../utils/storage';


interface NavbarProps {
  onNavigate?: (page: string) => void;
  currentPage?: string;
  isVisible?: boolean;
}

export function Navbar({ onNavigate, currentPage, isVisible = true }: NavbarProps) {
  const [isWorkDropdownOpen, setIsWorkDropdownOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const [visibility, setVisibility] = useState<SectionVisibility>(storage.getSectionVisibility());

  useEffect(() => {
    const handleUpdate = () => {
      setVisibility(storage.getSectionVisibility());
    };

    window.addEventListener('storage', handleUpdate);
    window.addEventListener('content-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('content-updated', handleUpdate);
    };
  }, []);


  const workDropdownItems = [
    { label: 'Research and Publications', page: 'research-books' },
    { label: 'Conference and Journals', page: 'journals' },
    { label: 'Experience', page: 'work-experience' },
  ];

  const isWorkPage = ['research-books', 'journals', 'work-experience'].includes(currentPage || '');

  // Navigation handler that ensures scroll reset
  const handleNavigate = (page: string) => {
    // Close dropdowns if open
    setIsWorkDropdownOpen(false);
    setIsMoreDropdownOpen(false);
    
    // Navigate to page (scroll reset will be handled by App.tsx)
    onNavigate?.(page);
  };

  return (
    <nav 
      className="fixed top-0 left-0 right-0 bg-white border-b border-black transition-all duration-700 ease-out"
      style={{
        transform: isVisible ? 'translateY(0)' : 'translateY(-120%)',
        zIndex: 100,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="text-black uppercase tracking-tight text-lg font-medium">
            Rahul Dixit
          </div>
          
          <div className="flex items-center gap-12">
            <button 
              onClick={() => handleNavigate('home')}
              className={`uppercase tracking-wide text-sm transition-colors ${
                currentPage === 'home' ? 'text-red-600' : 'text-black'
              }`}
            >
              Home
            </button>
            
            <div className="relative">
              <button className={`flex items-center gap-1 uppercase tracking-wide text-sm transition-colors ${
                isWorkPage ? 'text-red-600' : 'text-black'
              }`}>
                Work
                <ChevronDown 
                  className="w-4 h-4 cursor-pointer" 
                  onClick={() => setIsWorkDropdownOpen(!isWorkDropdownOpen)}
                />
              </button>
              
              {isWorkDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white border-2 border-black shadow-2xl">
                  {workDropdownItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleNavigate(item.page)}
                      className={`block w-full text-left px-6 py-4 transition-colors border-b border-black last:border-b-0 uppercase tracking-wide text-xs ${
                        currentPage === item.page 
                          ? 'bg-black text-white' 
                          : 'text-black bg-white hover:bg-black hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={() => handleNavigate('open-projects')}
              className={`uppercase tracking-wide text-sm transition-colors ${
                currentPage === 'open-projects' ? 'text-red-600' : 'text-black'
              }`}
            >
              Open Projects
            </button>
            
            <button 
              onClick={() => handleNavigate('about')}
              className={`uppercase tracking-wide text-sm transition-colors ${
                currentPage === 'about' ? 'text-red-600' : 'text-black'
              }`}
            >
              About
            </button>

            {/* Additional Pages "More" Dropdown */}
            {(visibility.blogs || visibility.resources || visibility.achievements || visibility.caseStudies || visibility.openQuestions) && (
              <div className="relative">
                <button className={`flex items-center gap-1 uppercase tracking-wide text-sm transition-colors ${
                  ['blogs', 'resources', 'achievements', 'case-studies', 'open-questions'].includes(currentPage || '') ? 'text-red-600' : 'text-black'
                }`}>
                  More
                  <ChevronDown 
                    className="w-4 h-4 cursor-pointer" 
                    onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
                  />
                </button>
                
                {isMoreDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white border-2 border-black shadow-2xl">
                    {visibility.blogs && (
                      <button
                        onClick={() => handleNavigate('blogs')}
                        className={`block w-full text-left px-6 py-4 transition-colors border-b border-black uppercase tracking-wide text-xs ${
                          currentPage === 'blogs' ? 'bg-black text-white' : 'text-black bg-white hover:bg-black hover:text-white'
                        }`}
                      >
                        Blogs
                      </button>
                    )}
                    {visibility.resources && (
                      <button
                        onClick={() => handleNavigate('resources')}
                        className={`block w-full text-left px-6 py-4 transition-colors border-b border-black uppercase tracking-wide text-xs ${
                          currentPage === 'resources' ? 'bg-black text-white' : 'text-black bg-white hover:bg-black hover:text-white'
                        }`}
                      >
                        Resources
                      </button>
                    )}
                    {visibility.achievements && (
                      <button
                        onClick={() => handleNavigate('achievements')}
                        className={`block w-full text-left px-6 py-4 transition-colors border-b border-black uppercase tracking-wide text-xs ${
                          currentPage === 'achievements' ? 'bg-black text-white' : 'text-black bg-white hover:bg-black hover:text-white'
                        }`}
                      >
                        Achievements
                      </button>
                    )}
                    {visibility.caseStudies && (
                      <button
                        onClick={() => handleNavigate('case-studies')}
                        className={`block w-full text-left px-6 py-4 transition-colors border-b border-black uppercase tracking-wide text-xs ${
                          currentPage === 'case-studies' ? 'bg-black text-white' : 'text-black bg-white hover:bg-black hover:text-white'
                        }`}
                      >
                        Case Studies
                      </button>
                    )}
                    {visibility.openQuestions && (
                      <button
                        onClick={() => handleNavigate('open-questions')}
                        className={`block w-full text-left px-6 py-4 transition-colors border-b border-black last:border-b-0 uppercase tracking-wide text-xs ${
                          currentPage === 'open-questions' ? 'bg-black text-white' : 'text-black bg-white hover:bg-black hover:text-white'
                        }`}
                      >
                        Open Questions
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}