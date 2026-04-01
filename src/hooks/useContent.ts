import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';

export function useHomeContent() {
  const [content, setContent] = useState(storage.getHomeContent());

  useEffect(() => {
    const handleStorage = () => {
      setContent(storage.getHomeContent());
    };

    window.addEventListener('storage', handleStorage);
    // Also listen for a custom event for same-tab updates
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return content;
}

export function useBooks() {
  const [books, setBooks] = useState(storage.getBooks());

  useEffect(() => {
    const handleStorage = () => {
      setBooks(storage.getBooks());
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return books;
}

export function useResearchInterests() {
  const [interests, setInterests] = useState(storage.getResearchInterests());

  useEffect(() => {
    const handleStorage = () => {
      setInterests(storage.getResearchInterests());
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return interests;
}

export function useJournals() {
  const [journals, setJournals] = useState(storage.getJournals());

  useEffect(() => {
    const handleStorage = () => {
      setJournals(storage.getJournals());
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return journals;
}

export function useExperiences() {
  const [experiences, setExperiences] = useState(storage.getExperiences());

  useEffect(() => {
    const handleStorage = () => {
      setExperiences(storage.getExperiences());
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return experiences;
}

export function useProjects() {
  const [projects, setProjects] = useState(storage.getProjects());

  useEffect(() => {
    const handleStorage = () => {
      setProjects(storage.getProjects());
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return projects;
}

export function useAboutContent() {
  const [content, setContent] = useState(storage.getAboutContent());

  useEffect(() => {
    const handleStorage = () => {
      setContent(storage.getAboutContent());
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return content;
}

export function useCTAButtons() {
  const [buttons, setButtons] = useState(storage.getCTAButtons());

  useEffect(() => {
    const handleStorage = () => {
      setButtons(storage.getCTAButtons());
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('content-updated', handleStorage);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('content-updated', handleStorage);
    };
  }, []);

  return buttons.filter((button: any) => button.enabled);
}

export function useBlogs() {
  const [blogs, setBlogs] = useState(storage.getBlogs());
  useEffect(() => {
    const handleUpdate = () => setBlogs(storage.getBlogs());
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('content-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('content-updated', handleUpdate);
    };
  }, []);
  return blogs;
}

export function useResources() {
  const [resources, setResources] = useState(storage.getResources());
  useEffect(() => {
    const handleUpdate = () => setResources(storage.getResources());
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('content-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('content-updated', handleUpdate);
    };
  }, []);
  return resources;
}

export function useAchievements() {
  const [achievements, setAchievements] = useState(storage.getAchievements());
  useEffect(() => {
    const handleUpdate = () => setAchievements(storage.getAchievements());
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('content-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('content-updated', handleUpdate);
    };
  }, []);
  return achievements;
}

export function useCaseStudies() {
  const [studies, setStudies] = useState(storage.getCaseStudies());
  useEffect(() => {
    const handleUpdate = () => setStudies(storage.getCaseStudies());
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('content-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('content-updated', handleUpdate);
    };
  }, []);
  return studies;
}

export function useOpenQuestions() {
  const [questions, setQuestions] = useState(storage.getOpenQuestions());
  useEffect(() => {
    const handleUpdate = () => setQuestions(storage.getOpenQuestions());
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('content-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('content-updated', handleUpdate);
    };
  }, []);
  return questions;
}

export function useSectionVisibility() {
  const [visibility, setVisibility] = useState(storage.getSectionVisibility());
  useEffect(() => {
    const handleUpdate = () => setVisibility(storage.getSectionVisibility());
    window.addEventListener('storage', handleUpdate);
    window.addEventListener('content-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('content-updated', handleUpdate);
    };
  }, []);
  return visibility;
}