import React, { useState, useMemo } from 'react';
import { INITIAL_EVENTS } from './data/clubData';
import { useLocalStorage } from './hooks/useLocalStorage';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PolesSection from './components/PolesSection';
import EventsSection from './components/EventsSection';
import QuizSection from './components/QuizSection';
import MembershipSection from './components/MembershipSection';
import Footer from './components/Footer';

export default function App() {
  const [joinedEventIds, setJoinedEventIds] = useLocalStorage('otaku_esgis_joined_events_v1', []);
  const [memberCard, setMemberCard] = useLocalStorage('otaku_esgis_member_card_v1', null);
  const [preselectedPole, setPreselectedPole] = useState('');

  const handleToggleJoinEvent = (eventId) => {
    setJoinedEventIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const totalParticipantsCount = useMemo(() => {
    const base = INITIAL_EVENTS.reduce((sum, evt) => sum + evt.takenSpots, 0);
    return base + joinedEventIds.length;
  }, [joinedEventIds]);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />

      <main className="flex-1">
        <Hero totalParticipantsCount={totalParticipantsCount} />

        <PolesSection
          onSelectPoleForMembership={(poleShortName) => setPreselectedPole(poleShortName)}
        />

        <EventsSection
          events={INITIAL_EVENTS}
          joinedEventIds={joinedEventIds}
          onToggleJoinEvent={handleToggleJoinEvent}
        />

        <QuizSection
          onApplyQuizPole={(recommendedPoleName) => setPreselectedPole(recommendedPoleName)}
        />

        <MembershipSection
          preselectedPole={preselectedPole}
          memberCard={memberCard}
          setMemberCard={setMemberCard}
        />
      </main>

      <Footer />
    </div>
  );
}