import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SpinnerLoader } from './components/SpinnerLoader';
import { WorkSection } from './components/WorkSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { JournalsPage } from './components/JournalsPage';
import { ResearchBooksPage } from './components/ResearchBooksPage';
import { WorkExperiencePage } from './components/WorkExperiencePage';
import { OpenProjectsPage } from './components/OpenProjectsPage';
import { AboutPage } from './components/AboutPage';
import { BlogsEditor } from './components/dashboard/editors/BlogsEditor';
import { ResourcesEditor } from './components/dashboard/editors/ResourcesEditor';
import { AchievementsEditor } from './components/dashboard/editors/AchievementsEditor';
import { CaseStudiesEditor } from './components/dashboard/editors/CaseStudiesEditor';
import { OpenQuestionsEditor } from './components/dashboard/editors/OpenQuestionsEditor';
import { BlogsPage } from './components/BlogsPage';
import { ResourcesPage } from './components/ResourcesPage';
import { AchievementsPage } from './components/AchievementsPage';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { OpenQuestionsPage } from './components/OpenQuestionsPage';

import { storage } from './utils/storage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [route, setRoute] = useState(window.location.pathname);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showNavbar, setShowNavbar] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  /* ---------------- LOADER ---------------- */

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  /* ---------------- SCROLL RESTORE ---------------- */

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname);
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setScrollY(0);
  }, [currentPage, route]);

  /* ---------------- HOME SCROLL TRACKING ---------------- */

  useEffect(() => {
    if (currentPage !== 'home') {
      setShowNavbar(true);
      return;
    }

    const handleScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      setShowNavbar(y > 10);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  /* ---------------- BLOCK RENDER WHILE LOADING ---------------- */

  if (isLoading) {
    return <SpinnerLoader />;
  }

  /* ---------------- DASHBOARD ---------------- */

  if (route === '/dashboard') {
    if (!isAuthenticated) {
      return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
    }

    return (
      <DashboardLayout
        onLogout={() => {
          setIsAuthenticated(false);
          window.history.pushState({}, '', '/');
          setRoute('/');
          window.scrollTo(0, 0);
        }}
      >
        {(activeSection) => {
          switch (activeSection) {
            case 'blogs':
              return <BlogsEditor />;
            case 'resources':
              return <ResourcesEditor />;
            case 'achievements':
              return <AchievementsEditor />;
            case 'case-studies':
              return <CaseStudiesEditor />;
            case 'open-questions':
              return <OpenQuestionsEditor />;
            default:
              return <HomeEditor />;
          }
        }}
      </DashboardLayout>
    );
  }


  /* ---------------- OTHER PAGES ---------------- */

  if (currentPage === 'journals') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <JournalsPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'research-books') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <ResearchBooksPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'work-experience') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <WorkExperiencePage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'open-projects') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <OpenProjectsPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'about') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <AboutPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'blogs') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <BlogsPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'resources') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <ResourcesPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'achievements') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <AchievementsPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'case-studies') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <CaseStudiesPage />
        <ContactSection compact />
      </div>
    );
  }

  if (currentPage === 'open-questions') {
    return (
      <div className="bg-white">
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
        <OpenQuestionsPage />
        <ContactSection compact />
      </div>
    );
  }


  /* ---------------- HOME PAGE ---------------- */

  return (
    <div className="bg-white overflow-x-hidden">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} isVisible />

      <HeroSection />

      {/* REAL HEIGHT WRAPPER */}
      <div className="relative bg-white z-10">
        {/* VISUAL OVERLAP ONLY */}
        <div
          className="transition-transform duration-700 ease-out"
          style={{
            transform:
              scrollY > 150
                ? `translateY(${Math.max(-50, -(scrollY - 150) * 0.5)}px)`
                : 'translateY(0)',
          }}
        >
          <WorkSection onNavigate={setCurrentPage} />
          <ServicesSection />
          <AboutSection />
          <ContactSection />
        </div>
      </div>
    </div>
  );
}
