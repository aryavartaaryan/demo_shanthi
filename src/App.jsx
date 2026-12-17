import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { booking } from './data/content';
import { getPath, subscribe } from './lib/router';
import Preloader from './components/ui/Preloader';
import Navigation from './components/layout/Navigation';
import Hero from './components/sections/Hero';
import Philosophy from './components/sections/Philosophy';
import MeetShanthi from './components/sections/MeetShanthi';
import Programmes from './components/sections/Programmes';
import Interlude from './components/sections/Interlude';
import Approach from './components/sections/Approach';
import Testimonials from './components/sections/Testimonials';
import GroupSessions from './components/sections/GroupSessions';
import ClarityCall from './components/sections/ClarityCall';
import FloatingCta from './components/ui/FloatingCta';
import Footer from './components/layout/Footer';
import ProgrammeModal from './components/modals/ProgrammeModal';
import GroupSessionsModal from './components/modals/GroupSessionsModal';
import StoryModal from './components/modals/StoryModal';
import DiscoverBanner from './components/sections/DiscoverBanner';
import DiscoverYourPath from './pages/DiscoverYourPath';
import CompanionChat from './pages/CompanionChat';
import { CompanionProvider } from './components/companion/CompanionContext';
import CompanionShell from './components/companion/CompanionShell';

export default function App() {
  const [programmeId, setProgrammeId] = useState(null);
  const [groupsOpen, setGroupsOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [path, setPath] = useState(getPath);
  const [introDone, setIntroDone] = useState(
    () => typeof window !== 'undefined' && !!sessionStorage.getItem('sa-intro-seen')
  );

  useEffect(() => subscribe(() => setPath(getPath())), []);
  const isDiscover = path.startsWith('/discover-your-path');
  const isChat = path.startsWith('/chat');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const openBooking = useCallback(() => {
    window.open(booking.calendlyUrl, '_blank', 'noopener,noreferrer');
  }, []);

  const openProgramme = useCallback((id) => {
    setStoryOpen(false);
    setProgrammeId(id);
  }, []);

  return (
    <CompanionProvider>
    <MotionConfig reducedMotion="user">
      <Preloader onDone={() => setIntroDone(true)} />
      <div className="grain" aria-hidden="true" />
      <motion.div className="progress-bar" style={{ scaleX }} aria-hidden="true" />

      <Navigation onBook={openBooking} onOpenProgramme={openProgramme} />

      <main id="main">
        {isDiscover ? (
          <DiscoverYourPath onBook={openBooking} onOpenProgramme={openProgramme} />
        ) : isChat ? (
          <CompanionChat onBook={openBooking} onOpenProgramme={openProgramme} />
        ) : (
          <>
            <Hero onOpenStory={() => setStoryOpen(true)} ready={introDone} />
            <Philosophy />
            <MeetShanthi onOpenStory={() => setStoryOpen(true)} onBook={openBooking} />
            <Programmes onOpenProgramme={openProgramme} onBook={openBooking} />
            <DiscoverBanner />
            <Interlude />
            <Approach />
            <Testimonials onBook={openBooking} />
            <GroupSessions onExplore={() => setGroupsOpen(true)} onBook={openBooking} />
            <ClarityCall onBook={openBooking} />
          </>
        )}
      </main>

      <Footer onBook={openBooking} onOpenProgramme={openProgramme} />

      <FloatingCta onBook={openBooking} />

      {!isChat && <CompanionShell onBook={openBooking} onOpenProgramme={openProgramme} />}

      <ProgrammeModal
        programmeId={programmeId}
        onClose={() => setProgrammeId(null)}
        onBook={() => {
          setProgrammeId(null);
          openBooking();
        }}
      />
      <GroupSessionsModal
        open={groupsOpen}
        onClose={() => setGroupsOpen(false)}
        onBook={() => {
          setGroupsOpen(false);
          window.setTimeout(openBooking, 220);
        }}
      />
      <StoryModal
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        onBook={() => {
          setStoryOpen(false);
          window.setTimeout(openBooking, 220);
        }}
      />
    </MotionConfig>
    </CompanionProvider>
  );
}
