"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import YesIntro from "./YesIntro";

const story = [
  "First of all... thank you. 🥺",
  "I'm really sorry for whatever I did that hurt you.",
  "You are someone incredibly special to me, and I never want you to feel otherwise.",
  "podi panni",
  "Your smile means more to me than you probably realise.",
  "thadichi",
  "Sending you the biggest virtual hug ever. 🫂❤️",
];

export default function YesExperience({
  skipIntro = false,
}: {
  skipIntro?: boolean;
}) {
  const router = useRouter();
  const [introComplete, setIntroComplete] = useState(skipIntro);
  const [storyIndex, setStoryIndex] = useState(0);
  const petals = useMemo(() => Array.from({ length: 12 }), []);
  const particles = useMemo(() => Array.from({ length: 18 }), []);

  const next = () =>
    setStoryIndex((current) => Math.min(current + 1, story.length - 1));
  const handleIntroComplete = useCallback(() => setIntroComplete(true), []);

  if (!introComplete) {
    return <YesIntro onComplete={handleIntroComplete} />;
  }

  return (
    <main className="yes-page">
      <div className="yes-grain" aria-hidden="true" />
      <div className="petal-field" aria-hidden="true">
        {petals.map((_, i) => (
          <span
            key={i}
            className="petal"
            style={{
              left: `${5 + ((i * 8) % 94)}%`,
              ["--delay" as string]: `${(i % 6) * -1.7}s`,
              ["--duration" as string]: `${10 + (i % 4) * 2}s`,
              ["--drift" as string]: `${(i % 2 ? 1 : -1) * (25 + i * 3)}px`,
            }}
          />
        ))}
      </div>
      <div className="particle-field" aria-hidden="true">
        {particles.map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${6 + ((i * 13) % 90)}%`,
              top: `${8 + ((i * 19) % 82)}%`,
              ["--delay" as string]: `${(i % 7) * -0.65}s`,
              ["--duration" as string]: `${2.4 + (i % 4) * 0.7}s`,
            }}
          />
        ))}
      </div>

      <div className="yes-shell">
        <header className="yes-header">
          <p className="yes-overline">scene 03 · a softer world</p>
          <h1 className="yes-title serif">
            <span>YOU</span> <span>SAID</span> <span>YES!!!</span>{" "}
            <span>🥺❤️</span>
          </h1>
          <p className="yes-intro">
            Chinnuoo, you just made my heart a little happier.
          </p>
          {/* <div className="heart-orbit" aria-hidden="true">
            <div className="big-heart">
              <span>✦</span>
            </div>
          </div> */}
        </header>

        <section className="story-card" aria-live="polite" aria-atomic="true">
          <p className="story-label">a few things I want you to know</p>
          <p className="story-message" key={storyIndex}>
            {story[storyIndex]}
          </p>
          <div className="story-controls">
            <span className="story-count">
              {String(storyIndex + 1).padStart(2, "0")} /{" "}
              {String(story.length).padStart(2, "0")}
            </span>
            {storyIndex < story.length - 1 && (
              <button className="story-next" onClick={next}>
                keep reading <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
          <div className="story-dots" aria-hidden="true">
            {story.map((_, i) => (
              <i key={i} className={i === storyIndex ? "active" : ""} />
            ))}
          </div>
        </section>

        <div className="section-rule" aria-hidden="true">
          ♡
        </div>

        <section className="final-note">
          <p className="yes-overline">one last thing</p>
          <h2 className="serif">
            Even on days when I don&apos;t express it properly...
          </h2>
          <p>Please remember that you are special to me.</p>
          <div className="final-heart" aria-hidden="true">
            <div className="big-heart">
              <span>✦</span>
            </div>
          </div>
          <p className="signature">You mean a lot to me. Always. ❤️</p>
        </section>

        <button
          className="story-next"
          onClick={() => router.push("/")}
          style={{ display: "block", margin: "44px auto 0" }}
        >
          read it again gently ↗
        </button>
      </div>
    </main>
  );
}
