/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandMarqueeSection from './components/BrandMarqueeSection';
import SkillsStack from './components/SkillsStack';
import PortfolioGrid from './components/PortfolioGrid';
import ExperienceTimeline from './components/ExperienceTimeline';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import CvModal from './components/CvModal';
import BrandsModal from './components/BrandsModal';
import { PROJECTS } from './data/portfolioData';
import { ProjectItem } from './types';

export default function App() {
  const [currentLang, setCurrentLang] = useState<'tr' | 'en'>('tr');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isBrandsModalOpen, setIsBrandsModalOpen] = useState(false);
  const [highlightedBrandId, setHighlightedBrandId] = useState<string | undefined>(undefined);
  const [externalSearch, setExternalSearch] = useState<{ query: string; token: number } | null>(null);

  const toggleLanguage = () => {
    setCurrentLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  const handlePlayFeaturedVideo = (projectId: string) => {
    const proj = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];
    setSelectedProject(proj);
  };

  const handleOpenBrandsModal = (brandId?: string) => {
    setHighlightedBrandId(brandId);
    setIsBrandsModalOpen(true);
  };

  const handleSelectBrandToFilter = (searchKeyword: string) => {
    setIsBrandsModalOpen(false);
    setExternalSearch((prev) => ({
      query: searchKeyword,
      token: (prev?.token || 0) + 1,
    }));
    const el = document.getElementById('projeler');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col font-sans selection:bg-amber-400 selection:text-black">
      {/* Top Navbar */}
      <Navbar
        currentLang={currentLang}
        onToggleLang={toggleLanguage}
        onOpenCvModal={() => setIsCvModalOpen(true)}
        onOpenBrandsModal={() => handleOpenBrandsModal()}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          currentLang={currentLang}
          onPlayFeaturedVideo={handlePlayFeaturedVideo}
          onOpenCvModal={() => setIsCvModalOpen(true)}
        />

        {/* Reference Brands Marquee Strip */}
        <BrandMarqueeSection
          currentLang={currentLang}
          onOpenBrandsModal={handleOpenBrandsModal}
        />

        {/* Software & Capabilities Stack */}
        <SkillsStack currentLang={currentLang} />

        {/* Filterable Portfolio Grid */}
        <PortfolioGrid
          currentLang={currentLang}
          onSelectProject={(project) => setSelectedProject(project)}
          externalSearch={externalSearch}
        />

        {/* Career & Work Experience Timeline */}
        <ExperienceTimeline currentLang={currentLang} />

        {/* Bio, Education, Languages & Certifications */}
        <AboutSection
          currentLang={currentLang}
          onOpenCvModal={() => setIsCvModalOpen(true)}
        />

        {/* Contact & Project Brief Form */}
        <ContactSection currentLang={currentLang} />
      </main>

      {/* Footer */}
      <Footer currentLang={currentLang} />

      {/* Video & Media Lightbox Modal */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        currentLang={currentLang}
      />

      {/* Official CV & Printable Resume Modal */}
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
        currentLang={currentLang}
      />

      {/* All Reference Brands Modal */}
      <BrandsModal
        isOpen={isBrandsModalOpen}
        onClose={() => setIsBrandsModalOpen(false)}
        currentLang={currentLang}
        highlightedBrandId={highlightedBrandId}
        onSelectBrandToFilter={handleSelectBrandToFilter}
      />
    </div>
  );
}
