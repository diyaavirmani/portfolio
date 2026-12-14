import styles from "./who-am-i.module.css";

type Props = { disabled: boolean; onOpen: (source: HTMLButtonElement) => void };

// Both keys open the same page and share one keyboard stop.
export default function WhoAmI({ disabled, onOpen }: Props) {
  return <button type="button" className={styles.question} aria-label="Who am I? About Diya"
    aria-haspopup="dialog" disabled={disabled} onClick={event => onOpen(event.currentTarget)}>
    <svg aria-hidden="true" viewBox="0 0 320 252" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round">
      {/* A second, finer pass gives the marker strokes their uneven edges. */}
      <g strokeWidth="5.2">
        <path d="M35 26Q40 45 49 69L47 25Q52 50 59 68Q58 49 61 24"/>
        <path d="M69 10Q71 39 74 74M81 30Q81 52 85 71M72 49L82 49"/>
        <path d="M95 43C86 43 87 56 90 65C95 81 105 57 102 48Q100 41 95 43"/>
      </g>
      <path strokeWidth="1.1" opacity=".82" strokeDasharray="6 1 2 2 10 1"
        d="M32 26Q38 49 45 65M49 57L50 67M44 24L46 51M60 23L59 53M64 23L61 67M66 12L70 63M76 74L75 57M84 31L85 52M90 46Q83 52 89 69M94 40Q106 37 105 54"/>
      <g className={styles.arrows} strokeWidth="1.55">
        <path pathLength="1" d="M33 71C2 92 12 112 45 137L40 129M45 137L32 130"/>
        <path pathLength="1" d="M272 152Q299 169 278 205L278 194M278 205L286 198"/>
      </g>
      <g transform="rotate(-15 236 230)" strokeWidth="3.9">
        <path d="M229 217L242 216M235 217Q236 232 236 243M228 244L242 243"/>
        <path d="M229 219L240 218M233 222L234 241M230 246L241 245" strokeWidth="1" opacity=".7"/>
      </g>
    </svg>
    <span className={styles.keys} aria-hidden="true">
      <span className={styles.cap}>A</span>
      <span className={styles.cap}>M</span>
    </span>
  </button>;
}
