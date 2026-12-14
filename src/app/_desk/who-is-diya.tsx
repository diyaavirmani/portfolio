import { useState } from "react";
import styles from "./who-is-diya.module.css";

type Props = { disabled: boolean; onOpen: (source: HTMLButtonElement) => void };

const letters = ["D", "I", "Y", "A"];

// The four keys open the same page, so Tab visits the group just once.
export default function WhoIsDiya({ disabled, onOpen }: Props) {
  const [active, setActive] = useState(0);
  return <div className={styles.question} role="group" aria-label="Who’s Diya?">
    <svg aria-hidden="true" viewBox="0 0 464 240" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round">
      {/* A second, finer pass gives the marker strokes their uneven edges. */}
      <g strokeWidth="5.2">
        <path d="M35 26Q40 45 49 69L47 25Q52 50 59 68Q58 49 61 24"/>
        <path d="M69 10Q71 39 74 74M81 30Q81 52 85 71M72 49L82 49"/>
        <path d="M95 43C86 43 87 56 90 65C95 81 105 57 102 48Q100 41 95 43"/>
        <path d="M108 28L106 36M123 43C116 39 107 48 114 53C118 56 126 56 124 63C122 69 113 70 110 66" strokeWidth="4.6"/>
      </g>
      <path strokeWidth="1.1" opacity=".82" strokeDasharray="6 1 2 2 10 1"
        d="M32 26Q38 49 45 65M49 57L50 67M44 24L46 51M60 23L59 53M64 23L61 67M66 12L70 63M76 74L75 57M84 31L85 52M90 46Q83 52 89 69M94 40Q106 37 105 54"/>
      <g className={styles.arrows} strokeWidth="1.55">
        <path pathLength="1" d="M33 71C2 92 12 112 45 137L40 129M45 137L32 130"/>
        <path pathLength="1" d="M419 139Q448 156 425 193L425 182M425 193L433 186"/>
      </g>
      <g transform="translate(142 -13) rotate(-13 236 230)" strokeWidth="3.9">
        <path d="M227 220C227 209 245 209 245 219C245 226 235 225 235 234M235 242L235 243"/>
        <path d="M225 220Q226 210 236 210M247 218Q248 224 240 227M233 233L233 235" strokeWidth="1" opacity=".7"/>
      </g>
    </svg>
    <div className={styles.keys}>
      {letters.map((letter, index) => <button key={letter} type="button" className={styles.cap}
        aria-label={letter + ", open About Diya"} aria-haspopup="dialog" disabled={disabled}
        tabIndex={index === active ? 0 : -1} onFocus={() => setActive(index)}
        onKeyDown={event => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const step = event.key === "ArrowRight" ? 1 : -1;
          const next = (index + step + letters.length) % letters.length;
          event.currentTarget.parentElement?.querySelectorAll("button")[next].focus();
        }}
        onClick={event => onOpen(event.currentTarget)}>{letter}</button>)}
    </div>
  </div>;
}
