import { useEffect, useState } from "react";
import { profile } from "./content";
import styles from "./about.module.css";

// The filament, the knot and the fold of the paper plane share one pencil line.
function IdeaSketch() {
  const [play, replay] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  const drawing = <svg key={play} viewBox="0 0 420 79" fill="none" stroke="currentColor" strokeWidth="1.65"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className={styles.bulb} transform="rotate(-13 29 37)">
        <path d="M22 49c0-6-9-9-9-19a16 16 0 0 1 32 0c0 9-8 13-8 18z" fill="#ffc87616" />
        <path d="m22 53 15-1m-14 5 13-1m-11 5 9-1q-3 6-9 1M18 28q1-6 8-9"/>
        <path d="M26 48c0-7-7-17-3-17 3 0 3 6 6 6s4-6 6-6c4 1-3 10-3 17" strokeWidth="1.3"/>
        <path className={styles.rays} d="m29 8 1-6M15 12l-4-6M8 25l-6-2m8 14-6 2m40-27 4-6m2 16 6-2m-6 16 6 2"/>
      </g>
      <path className={styles.thread} pathLength="1" d="M41 46C81 65 107 15 141 37S175 66 191 49C216 21 174 8 171 31C167 64 234 55 236 29C237 9 198 14 199 45C200 77 249 71 238 39C229 13 191 61 248 52S298 12 320 24C341 36 305 58 301 39C296 13 333 60 378 34"/>
      <g className={styles.plane}>
        <path d="M367 23 417 6l-17 41-14-12-9 10 1-14z" fill="#4d4050"/>
        <path d="m367 23 50-17-39 25z" fill="#ffdf9d"/>
        <path d="m417 6-35 27 18 14z" fill="#ffbe76"/>
        <path d="M378 31 417 6l-35 27-5 12" stroke="#925536" strokeWidth="1"/>
      </g>
      <path d="M103 12q0 7 6 7-6 0-6 7 0-7-6-7 6 0 6-7ZM346 48q0 9 7 9-7 0-7 9 0-9-7-9 7 0 7-9Z" strokeWidth="1.25" />
    </svg>;
  if (still) return <div className={styles.sketch}>{drawing}</div>;
  return <button type="button" className={styles.sketch} onClick={() => replay(n => n + 1)}
    aria-label="Replay the sketch from light bulb to paper plane" title="Replay the sketch">
    {drawing}
  </button>;
}

function Postmark() {
  return <svg className={styles.postmark} viewBox="0 0 110 110" role="img" aria-label={profile.location}>
    <defs>
      <path id="postmark-city" d="M17 56a38 38 0 0 1 76 0"/>
      <path id="postmark-country" d="M11 53a44 44 0 0 0 88 0"/>
    </defs>
    <g fill="none" stroke="currentColor">
      <circle cx="55" cy="55" r="51" fill="#1d2943" strokeWidth="2.1"/>
      <circle cx="55" cy="55" r="47.8" strokeWidth=".7"/>
      <circle cx="55" cy="55" r="32" strokeWidth="1.2"/>
      {/* India Gate, also visible through the window over the desk. */}
      <g strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round">
        <path d="M32 75h46M34 72h14v-9a7 8 0 0 1 14 0v9h14M37 72l2-22h32l2 22M38 50v-3h34v3M40 47v-6h30v6M37 41v-3h36v3M42 38v-4h26v4M46 34v-3h18v3M49 31l1-2h10l1 2"/>
        <path d="M44 72v-9c0-16 22-16 22 0v9M37 68h7m22 0h7M39 58h5m22 0h5M51 43h8M41 52h4m20 0h4" strokeWidth="1.1"/>
      </g>
    </g>
    <g fill="currentColor" textAnchor="middle">
      <text><textPath href="#postmark-city" startOffset="50%">{profile.location.toUpperCase()}</textPath></text>
      <text><textPath href="#postmark-country" startOffset="50%">INDIA</textPath></text>
      <path d="m15 50 1.7 4 4.3 1-4.3 1-1.7 4-1.7-4L9 55l4.3-1zm80 0 1.7 4 4.3 1-4.3 1-1.7 4-1.7-4-4.3-1 4.3-1z"/>
    </g>
  </svg>;
}

export default function About() {
  return <div className={styles.letter}>
    <div className={styles.identity}>
      <figure className={styles.print}>
        <img src="/concepts/diya-portrait-720.webp" alt="Portrait of Diya Virmani" width="720" height="720" />
        <figcaption>{profile.name}</figcaption>
        <Postmark />
      </figure>
      <div className={styles.education}>
        <strong>AI &amp; automation</strong>
        <p>B.Tech in Artificial Intelligence &amp; Data Science</p>
        <p>VIPS-TC · Class of 2027</p>
      </div>
    </div>
    <div className={styles.story}>
      <IdeaSketch />
      <p>{profile.perspective}</p>
      <p className={styles.takeaway}>That <em>messy middle</em> is what I enjoy most about engineering.</p>
      <p>{profile.hobbies}</p>
    </div>
  </div>;
}
