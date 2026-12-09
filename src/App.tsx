/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { LearningProgressProvider } from './context/LearningProgressContext';
import { UserSessionProvider, useUserSession } from './context/UserSessionContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AdminFlowSection } from './components/AdminFlowSection';
import { JknSection } from './components/JknSection';
import { SafetyK3Section } from './components/SafetyK3Section';
import { VideoSection } from './components/VideoSection';
import { SubscribeAndFooter } from './components/SubscribeAndFooter';
import { TeamInboxModal } from './components/TeamInboxModal';
import { VisitorLoginGate } from './components/VisitorLoginGate';

function CareToonShell() {
  const { visitor } = useUserSession();

  if (!visitor) {
    return <VisitorLoginGate />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFD] text-[#1F3A70]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AdminFlowSection />
        <JknSection />
        <SafetyK3Section />
        <VideoSection />
      </main>
      <SubscribeAndFooter />
      <TeamInboxModal />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <UserSessionProvider>
            <LearningProgressProvider>
              <CareToonShell />
            </LearningProgressProvider>
          </UserSessionProvider>
        </LanguageProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
