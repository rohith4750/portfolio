import React, { useState } from 'react';
import { Header } from './components/Header';
import { FreelanceHero } from './components/FreelanceHero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { LiveEmbedModal } from './components/LiveEmbedModal';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Project } from './types/portfolio';

export function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [embedUrl, setEmbedUrl] = useState<string | null>(null);
  const [embedTitle, setEmbedTitle] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpenEmbed = (url: string, title: string) => {
    setEmbedUrl(url);
    setEmbedTitle(title);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>

      {/* Top Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenEmbed={handleOpenEmbed}
      />

      <main>
        {/* Freelance Engineer Hero Banner */}
        <FreelanceHero />

        {/* Development Services Offered */}
        <ServicesSection />

        {/* Client Case Studies & Production Systems */}
        <ProjectShowcase
          onOpenEmbed={handleOpenEmbed}
          onOpenDetailModal={(project) => setSelectedProject(project)}
        />

        {/* Client Project Inquiry Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Browser Frame Modal for Live Client Sites */}
      <LiveEmbedModal
        url={embedUrl}
        title={embedTitle}
        onClose={() => setEmbedUrl(null)}
      />

      {/* Specs Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </div>
  );
}

export default App;
