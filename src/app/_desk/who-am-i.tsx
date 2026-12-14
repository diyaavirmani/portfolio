import styles from "./who-am-i.module.css";

type Props = { disabled: boolean; onOpen: (source: HTMLButtonElement) => void };

// The two keycaps form one question and one keyboard stop.
export default function WhoAmI({ disabled, onOpen }: Props) {
  return <button type="button" className={styles.question} aria-label="Who am I? About Diya Virmani"
    aria-haspopup="dialog" disabled={disabled} onClick={event => onOpen(event.currentTarget)}>
    <svg aria-hidden="true" viewBox="0 0 320 248" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(-7 73 42)" strokeWidth="5">
        <path d="M37 18Q39 36 45 62L55 32Q56 41 63 61Q67 36 75 17"/>
        <path d="M83 9Q82 33 84 64M84 49C88 38 98 26 98 43Q98 56 101 61"/>
        <path d="M119 34C110 34 104 49 108 59C114 70 129 50 126 39Q124 32 116 36"/>
        <path d="M34 19L40 50M59 40L64 55M80 14L81 45M93 36Q100 32 100 47M114 61Q125 59 128 42"
          strokeWidth="1.2" opacity=".7"/>
      </g>
      <g className={styles.arrows} strokeWidth="2.1">
        <path pathLength="1" d="M33 68C5 88 13 113 39 128L33 116M39 128L25 125"/>
        <path pathLength="1" d="M282 139Q319 161 283 204L285 189M283 204L295 196"/>
      </g>
      <g transform="rotate(-10 245 222)" strokeWidth="3.9">
        <path d="M221 209L238 208M229 209L230 238M221 239L239 237"/>
        <path d="M249 214C250 203 270 202 267 214C266 219 256 220 256 228M256 237L256 238"/>
      </g>
    </svg>
    <span className={styles.keys} aria-hidden="true">
      <span className={styles.cap}>A</span>
      <span className={styles.cap}>M</span>
    </span>
  </button>;
}
