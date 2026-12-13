'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

const messages = [
  'Wait... NO? 🥺',
  'Are you really still mad at me?',
  'Chinnuoo, I\'m genuinely sorry...',
  'I never wanted to hurt you.',
  'I wish I could go back and make things right.',
  'You\'re really important to me.',
  'I miss our happy moments.',
  'I know saying sorry isn\'t enough. I want to show you that I mean it.',
];

export default function NoExperience() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [lightning, setLightning] = useState(false);

  useEffect(() => {
    const flashTimer = window.setInterval(() => {
      setLightning(true);
      window.setTimeout(() => setLightning(false), 950);
    }, 6800 + Math.random() * 4500);
    return () => window.clearInterval(flashTimer);
  }, []);

  useEffect(() => {
    if (index >= messages.length - 1) return;
    const advanceTimer = window.setTimeout(() => setIndex((value) => value + 1), 3400);
    return () => window.clearTimeout(advanceTimer);
  }, [index]);

  const rainDrops = useMemo(() => Array.from({ length: 5 }), []);

  return (
    <main className="no-page">
      <div className="no-sky" aria-hidden="true" />
      <div className="no-ground" aria-hidden="true" />
      <div className="no-fog" aria-hidden="true" />
      <div className="rain rain-back" aria-hidden="true" />
      <div className="rain" aria-hidden="true" />
      <div className="rain rain-front" aria-hidden="true" />
      <div className="rain-floor" aria-hidden="true" />
      <div className={`lightning ${lightning ? 'flash' : ''}`} aria-hidden="true" />
      <div className="no-grain" aria-hidden="true" />
      {rainDrops.map((_, i) => <span key={i} aria-hidden="true" />)}

      <div className="lonely-person" aria-label="A lonely person standing under an umbrella">
        <div className="umbrella" />
        <div className="hair" />
        <div className="head" />
        <div className="body" />
        <div className="arm-left" />
        <div className="arm-right" />
        <div className="leg-left" />
        <div className="leg-right" />
      </div>

      <div className="no-scene-content">
        <div className="no-topline"><span>scene 02 · the rainy bit</span><span>for chinnuoo</span></div>
        <section className="no-copy" aria-live="polite" aria-atomic="true">
          <p className="no-copy-kicker">somewhere between sorry and please</p>
          <p className="no-message" key={index}>{messages[index]}</p>
          {index < messages.length - 1 && (
            <button className="no-continue" onClick={() => setIndex((value) => Math.min(value + 1, messages.length - 1))}>
              tap to continue · {index + 1}/{messages.length}
            </button>
          )}
          <div className="no-progress" aria-label={`Message ${index + 1} of ${messages.length}`}>
            {messages.map((_, dotIndex) => <i key={dotIndex} className={dotIndex === index ? 'active' : ''} />)}
          </div>
        </section>

        {index === messages.length - 1 && (
          <section className="no-final">
            <p>Can I please try again? 🥺</p>
            <button className="chance-button" onClick={() => router.push('/?retry=1')}>Give me one more chance <span aria-hidden="true">❤️</span></button>
          </section>
        )}
      </div>
    </main>
  );
}
