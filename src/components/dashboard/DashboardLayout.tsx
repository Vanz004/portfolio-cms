import { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  FileText, 
  Briefcase, 
  FolderOpen, 
  User as UserIcon,
  LogOut,
  Link as LinkIcon,
  LayoutTemplate,
  Newspaper,
  Library,
  Trophy,
  Rocket,
  HelpCircle
} from 'lucide-react';



interface DashboardLayoutProps {
  onLogout: () => void;
  children: (activeSection: string) => React.ReactNode;
}

export function DashboardLayout({ onLogout, children }: DashboardLayoutProps) {
  const [activeSection, setActiveSection] = useState('home');

  const sections = [
    { id: 'home', label: 'Home Page', icon: Home },
    { id: 'research', label: 'Research & Publications', icon: BookOpen },
    { id: 'journals', label: 'Journals & Conferences', icon: FileText },
    { id: 'experience', label: 'Work Experience', icon: Briefcase },
    { id: 'projects', label: 'Open Projects', icon: FolderOpen },
    { id: 'about', label: 'About Me', icon: UserIcon },
    { id: 'cta', label: 'CTA Buttons & Links', icon: LinkIcon },
    { id: 'blogs', label: 'Blogs', icon: Newspaper },
    { id: 'resources', label: 'Resource Materials', icon: Library },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'case-studies', label: 'Case Studies', icon: Rocket },
    { id: 'open-questions', label: 'Open Questions', icon: HelpCircle },
  ];

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <div className="w-72 bg-black text-white flex flex-col border-r-2 border-black">
        <div className="p-8 border-b-2 border-white">
          <h2 className="text-2xl uppercase tracking-tight mb-2">Dashboard</h2>
          <div className="w-16 h-1 bg-white mb-3"></div>
          <p className="text-gray-400 text-sm uppercase tracking-wide">Content Management</p>
        </div>

        <nav className="flex-1 p-6">
          <div className="space-y-3">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-5 py-4 transition-colors border-2 uppercase tracking-wide text-sm ${
                    activeSection === section.id
                      ? 'bg-red-600 text-white border-red-600'
                      : 'text-white border-white hover:bg-white hover:text-black'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="p-6 border-t-2 border-white">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-5 py-4 text-white border-2 border-white hover:bg-white hover:text-black transition-colors uppercase tracking-wide text-sm"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto bg-white">
        <div className="p-12">
          {children(activeSection)}
        </div>
      </div>
    </div>
  );
}