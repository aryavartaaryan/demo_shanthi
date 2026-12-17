import { useCallback, useEffect, useState } from 'react';
import DiscoverHero from '../components/discover/DiscoverHero';
import Assessment from '../components/discover/Assessment';
import ReflectionReport from '../components/discover/ReflectionReport';
import FaqExplorer from '../components/discover/FaqExplorer';
import DiscoverCta from '../components/discover/DiscoverCta';
import { goSection } from '../lib/router';

/** /discover-your-path — assessment + FAQ experience (Parts 2–6). */
export default function DiscoverYourPath({ onBook, onOpenProgramme }) {
  const [answers, setAnswers] = useState(null);

  const scrollTo = (id) => (e) => {
    e?.preventDefault?.();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // deep links: /discover-your-path#faq opens straight at the FAQ
  useEffect(() => {
    if (window.location.hash === '#faq') {
      const t = window.setTimeout(() => {
        document.getElementById('faq')?.scrollIntoView({ block: 'start' });
      }, 320);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, []);

  const complete = useCallback((a) => {
    setAnswers(a);
    window.setTimeout(() => {
      document.getElementById('reflection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }, []);

  return (
    <div className="dyp-page">
      <DiscoverHero onBegin={scrollTo('assessment')} onFaq={scrollTo('faq')} />
      {!answers ? (
        <Assessment onComplete={complete} />
      ) : (
        <ReflectionReport
          answers={answers}
          onOpenProgramme={onOpenProgramme}
          onBook={onBook}
          onRetake={() => {
            setAnswers(null);
            window.setTimeout(() => document.getElementById('assessment')?.scrollIntoView({ behavior: 'smooth' }), 60);
          }}
        />
      )}
      <FaqExplorer onBook={onBook} />
      <DiscoverCta onBook={onBook} onProgrammes={(e) => goSection(e, '#programmes')} />
    </div>
  );
}
