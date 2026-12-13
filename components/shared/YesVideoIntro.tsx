'use client';

import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

type YesVideoIntroProps = { onComplete: () => void };
export type YesVideoIntroHandle = { play: () => void };

const YesVideoIntro = forwardRef<YesVideoIntroHandle, YesVideoIntroProps>(function YesVideoIntro({ onComplete }, ref) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const completionTimer = useRef<number | null>(null);
  const [ending, setEnding] = useState(false);
  const [active, setActive] = useState(false);

  const completeAfter = useCallback((delay: number) => {
    if (completionTimer.current !== null) return;
    setEnding(true);
    completionTimer.current = window.setTimeout(onComplete, delay);
  }, [onComplete]);

  useImperativeHandle(ref, () => ({
    play: () => {
      setActive(true);
      const video = videoRef.current;
      if (!video) return;
      video.currentTime = 0;
      void video.play().catch(() => completeAfter(650));
    },
  }), [completeAfter]);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      completeAfter(450);
    } else {
      const video = videoRef.current;
      video?.play().catch(() => completeAfter(650));
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      if (completionTimer.current !== null) window.clearTimeout(completionTimer.current);
    };
  }, [active, completeAfter]);

  return (
    <div className={`yes-video-intro${active ? ' is-active' : ''}${ending ? ' is-ending' : ''}`} aria-hidden="true">
      <video
        ref={videoRef}
        className={`yes-intro-video${ending ? ' is-ending' : ''}`}
        autoPlay={active}
        muted
        playsInline
        loop={false}
        controls={false}
        preload="auto"
        onEnded={() => completeAfter(1700)}
        onError={() => completeAfter(650)}
      >
        <source src="/videos/yes-intro.mp4" type="video/mp4" />
      </video>
    </div>
  );
});

export default YesVideoIntro;
