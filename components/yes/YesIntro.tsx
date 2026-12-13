'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type IntroStage = 'playing' | 'fade' | 'pause' | 'ready';

type YesIntroProps = {
  onComplete: () => void;
};

export default function YesIntro({ onComplete }: YesIntroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<IntroStage>('playing');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setStage('fade');
      const reducedTimer = window.setTimeout(onComplete, 450);
      return () => {
        window.clearTimeout(reducedTimer);
        document.body.style.overflow = previousOverflow;
      };
    }

    return () => { document.body.style.overflow = previousOverflow; };
  }, [onComplete]);

  useEffect(() => {
    if (stage !== 'fade') return;
    const pauseTimer = window.setTimeout(() => setStage('pause'), 1050);
    return () => window.clearTimeout(pauseTimer);
  }, [stage]);

  useEffect(() => {
    if (stage !== 'pause') return;
    const completeTimer = window.setTimeout(onComplete, 520);
    return () => window.clearTimeout(completeTimer);
  }, [stage, onComplete]);

  const finish = () => {
    if (stage !== 'playing') return;
    setStage('fade');
  };

  const recoverFromPlaybackError = useCallback(() => setStage('fade'), []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(recoverFromPlaybackError);
  }, [recoverFromPlaybackError]);

  return (
    <div className={`yes-intro ${stage === 'fade' ? 'is-fading' : ''} ${stage === 'pause' ? 'is-paused' : ''}`} aria-label="Cinematic transition">
      <video
        ref={videoRef}
        className="yes-intro-video"
        autoPlay
        muted
        playsInline
        loop={false}
        controls={false}
        preload="auto"
        onEnded={finish}
        onError={recoverFromPlaybackError}
        tabIndex={-1}
        aria-hidden="true"
      >
        <source src="/videos/yes-intro.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
