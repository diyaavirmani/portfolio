import ui from "./studio.module.css";

// Start and duration in milliseconds. Adjacent strokes overlap slightly so the
// handwriting flows without holding up the rest of the introduction.
const strokes = [
  [0, 70, 4.2, "M15 10 Q11 23 7 43"],
  [56, 72, 4.3, "M38 8 C34 19 29 34 28 42"],
  [110, 60, 3.5, "M5 29 Q22 24 39 24"],
  [154, 65, 3.9, "M50 24 C49 28 42 46 52 39 L56 36"],
  [210, 28, 4.6, "M53 14 l.5 -1.3"],
  [230, 42, 3.8, "M64 39 Q63 45 59 49"],
  [285, 50, 3.6, "M89 13 Q100 11 111 11"],
  [323, 65, 4.1, "M101 12 C98 22 94 32 91 41"],
  [375, 45, 3.5, "M82 42 Q92 40 102 40"],
  [430, 92, 3.9, "M136 27 C131 17 116 33 119 40 Q123 46 138 24 Q130 52 145 36"],
  [510, 130, 3.9, "M150 24 L145 42 C153 27 167 14 160 35 L158 42 C166 27 180 15 174 33 Q169 49 186 35"],
] as const;

export default function ChalkGreeting() {
  return <p className={ui.greeting}>
    <span className="sr-only">Hi, I am</span>
    <svg viewBox="0 0 192 55" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {strokes.map(([delay, duration, width, d]) => <path key={delay} d={d} strokeWidth={width} pathLength="1"
        style={{ animationDelay: delay + "ms", animationDuration: duration + "ms" }} />)}
    </svg>
  </p>;
}
