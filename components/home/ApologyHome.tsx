'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import YesVideoIntro, { type YesVideoIntroHandle } from '@/components/shared/YesVideoIntro';

export default function ApologyHome() {
  const router = useRouter();
  const zoneRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<YesVideoIntroHandle>(null);
  const [yesScale, setYesScale] = useState(1);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [escapeCount, setEscapeCount] = useState(0);
  const [introOpen, setIntroOpen] = useState(false);

  useEffect(() => {
    const saved = Number(window.sessionStorage.getItem('chinnuoo-yes-scale') || '1');
    const fromRetry = new URLSearchParams(window.location.search).get('retry') === '1';
    setYesScale(Math.max(saved, fromRetry ? 1.16 : 1));
    if (fromRetry) window.history.replaceState({}, '', '/');
  }, []);

  const goYes = () => {
    window.sessionStorage.setItem('chinnuoo-yes-scale', String(yesScale));
    introRef.current?.play();
    setIntroOpen(true);
  };

  const completeIntro = useCallback(() => router.push('/yes?intro=complete'), [router]);

  const goNo = () => router.push('/no');

  const escapeNo = () => {
    const zone = zoneRef.current;
    if (!zone) return;
    const rect = zone.getBoundingClientRect();
    const buttonW = 112;
    const buttonH = 54;
    const padding = 4;
    const maxX = Math.max(0, rect.width - buttonW - padding * 2);
    const maxY = Math.max(0, rect.height - buttonH - padding * 2);
    const currentYesScale = Math.min(1.3, yesScale + 0.045);
    let nextX = padding + Math.random() * maxX;
    let nextY = padding + Math.random() * maxY;
    if (Math.abs(nextX - rect.width / 2) < 85) nextX = nextX < rect.width / 2 ? padding : Math.max(padding, maxX - padding);
    setNoPosition({ x: nextX, y: nextY });
    setYesScale(currentYesScale);
    window.sessionStorage.setItem('chinnuoo-yes-scale', String(currentYesScale));
    setEscapeCount((count) => count + 1);
  };

  return (
    <main className={`home-page${introOpen ? ' is-leaving' : ''}`}>
      <YesVideoIntro ref={introRef} onComplete={completeIntro} />
      <div className="home-grain" aria-hidden="true" />
      <span className="heart-spark spark-a" aria-hidden="true">✦</span>
      <span className="heart-spark spark-b" aria-hidden="true">♡</span>
      <span className="heart-spark spark-c" aria-hidden="true">✦</span>

      <section className="home-content" aria-labelledby="apology-title">
        <p className="home-kicker">a little something for you</p>
        <div className="pleading-emoji" aria-hidden="true">🥺</div>
        <h1 id="apology-title" className="home-title serif">Hey, chinnuoo...</h1>
        <p className="home-subtitle">Please don&apos;t stay mad at me.</p>

        <div className="home-actions">
          <button
            className="yes-button"
            style={{ '--yes-scale': yesScale } as CSSProperties}
            onClick={goYes}
            aria-label="Yes, I forgive you"
          >
            YES <span aria-hidden="true">❤️</span>
          </button>
          <div className="escape-zone" ref={zoneRef}>
            <button
              className="no-button"
              style={{ transform: `translate(${noPosition.x}px, ${noPosition.y}px)` }}
              onPointerEnter={(event) => { if (event.pointerType !== 'touch') escapeNo(); }}
              onPointerDown={(event) => { if (event.pointerType === 'touch') { event.preventDefault(); escapeNo(); } }}
              onClick={goYes}
              onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') goNo(); }}
              aria-label="No, not yet"
            >
              NO <span aria-hidden="true">💔</span>
            </button>
          </div>
        </div>
        <p className="button-note" aria-live="polite">
          {escapeCount > 0 ? 'the yes button is getting shyly persuasive...' : 'choose with your heart'}
        </p>
      </section>
    </main>
  );
}
