import styles from "./name-keys.module.css";

type Props = { disabled: boolean; onOpen: (source: HTMLButtonElement) => void };

// The skyline follows the sunset through the window, with India Gate on the last key.
const keys = [
  { letter: "D", skyline: "M0 81h7v-5h6v-3h4v8h5v5h8v-3h9v4h5v-7h8v5h5v-2h8v-7h4v-4h6v8h6v-3h5v7h6v-4h8v20H0Z" },
  { letter: "i", skyline: "M0 80h9v-6h4v-3h3v3h4v7h5v4h7v-6h8v7h8v-3h6v-4h3v3h8v-6h7v3h6v4h5v-7h7v5h10v19H0Z" },
  { letter: "y", skyline: "M0 81h6v-4h4v3h8v-6h5v5h5v6h8v3h9v3h5v-5h6v-4h9v-5h4v-3h5v6h4v4h9v-7h7v-4h2v4h4v23H0Z" },
  { letter: "a", skyline: "M0 77h4v-4h5v7h8v3h7v-6h5v3h8v5h9v-3h8v-5h4v4h5v3h6v-2h17v-5h6v-3h3v3h5v23H0Z" },
];

function Twilight({ index }: { index: number }) {
  return <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <g fill="#fff5dc">
      <circle cx={18 + index * 3} cy="15" r="1.1" />
      <circle cx="89" cy={43 - index * 8} r=".85" />
      <circle cx="11" cy={38 + index * 6} r=".75" />
      <circle cx="65" cy={8 + index * 2} r=".65" />
      {index === 3 && <path d="M77 10a9 9 0 1 1-9 14 10 10 0 0 0 9-14" />}
      {index === 1 && <path d="M73 43q.5 5 4 5-3.5.5-4 5-.5-4.5-4-5 3.5 0 4-5" />}
    </g>
    <path fill="#494771" opacity=".55" d="M0 73q13 3 19 0t13 1q9-4 15-1t11 0q5-4 14-1t14-1q6 0 14 2v27H0Z"/>
    <path fill="#252947" d={keys[index].skyline} />
    {index === 3 && <path fill="#252947" d="M70 84V69h-1v-3h3v-2h4v-1h4v1h4v2h3v3h-1v15h-5v-8a3 3 0 0 0-6 0v8Z" />}
    <path stroke="#ffddad" strokeWidth="1.7" strokeLinecap="round" opacity=".9"
      d={index % 2 ? "M6 88h1m20-1h1m44 4h1m15-7h1" : "M19 84h1m4 6h1m40-3h1m15 2h1"} />
  </svg>;
}

// All four letters open the same dialog and share a single tab stop.
export default function NameKeys({ disabled, onOpen }: Props) {
  return <button type="button" className={styles.name} aria-label="Diya, open About"
    aria-haspopup="dialog" disabled={disabled} onClick={event => onOpen(event.currentTarget)}>
    {keys.map(({ letter }, index) => <span key={letter} className={styles.cap} aria-hidden="true">
      <span className={styles.face}>
        <Twilight index={index} />
        <span className={styles.letter}>{letter}</span>
      </span>
    </span>)}
  </button>;
}
