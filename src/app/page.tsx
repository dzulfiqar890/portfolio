'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { BootScreen } from '@/components/layout/BootScreen';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlobalTransitions } from '@/components/layout/GlobalTransitions';
import { HeroSection } from '@/components/sections/HeroSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { CanvasRegistryProvider } from '@/components/three/CanvasManager';
import { DebugOverlay } from '@/components/three/DebugOverlay';
import { AudioManager } from '@/components/audio/AudioManager';
import { MusicDock } from '@/components/audio/MusicDock';
import { PixelDivider } from '@/components/ui/PixelDivider';

export default function HomePage() {
  const { isSwitchingLang } = useApp();

  return (
    <CanvasRegistryProvider>
      <div className={isSwitchingLang ? 'translate-x-1' : ''}>
        <BootScreen />
        <GlobalTransitions />
        <DebugOverlay />
        <Navbar />

      <main>
        {/* 1. Home / Hero */}
        <HeroSection />

        {/*<StripeDivider lightColor="var(--sky)" darkColor="var(--surface-dark)" />*/}

        {/* 2. Tech Stack */}
        <TechStackSection />

        <PixelDivider fromColor="var(--surface-dark)" toColor="var(--yellow)" seed={202} />

        {/* 3. Experience */}
        <ExperienceSection />

        <PixelDivider fromColor="var(--yellow)" toColor="var(--blue)" seed={303} />

        {/* 4. Certifications */}
        <CertificationsSection />

        <PixelDivider fromColor="var(--blue)" toColor="var(--pink)" seed={404} />

        {/* 5. Projects */}
        <ProjectsSection />

        <PixelDivider fromColor="var(--pink)" toColor="var(--surface-dark)" seed={505} />

        {/* 6. Contact */}
        <ContactSection />
      </main>

      <Footer />
      <AudioManager />
      <MusicDock />
      </div>
    </CanvasRegistryProvider>
  );
}
