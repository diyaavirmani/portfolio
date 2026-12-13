import ui from "./studio.module.css";

// Milliseconds from the start of the greeting, stroke duration, width and pen path.
const strokes = [
  [90, 115, 4.2, "M15 10 Q11 23 7 43"],
  [225, 111, 4.3, "M38 8 C34 19 29 34 28 42"],
  [357, 100, 3.5, "M5 29 Q22 24 39 24"],
  [488, 103, 3.9, "M50 24 C49 28 42 46 52 39 L56 36"],
  [609, 32, 4.6, "M53 14 l.5 -1.3"],
  [671, 60, 3.8, "M64 39 Q63 45 59 49"],
  [817, 79, 3.6, "M89 13 Q100 11 111 11"],
  [918, 102, 4.1, "M101 12 C98 22 94 32 91 41"],
  [1034, 71, 3.5, "M82 42 Q92 40 102 40"],
  [1170, 159, 3.9, "M136 27 C131 17 116 33 119 40 Q123 46 138 24 Q130 52 145 36"],
  [1340, 247, 3.9, "M150 24 L145 42 C153 27 167 14 160 35 L158 42 C166 27 180 15 174 33 Q169 49 186 35"],
] as const;

export default function ChalkGreeting() {
  return <p className={ui.greeting}>
    <span className="sr-only">Hi, I am</span>
    <svg viewBox="0 0 192 55" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <filter id="chalk-grain" x="-10%" y="-25%" width="120%" height="150%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="3" seed="16" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.65" xChannelSelector="R" yChannelSelector="G" result="hand" />
          <feColorMatrix in="grain" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  2 1 0 0 -.52" />
          <feComposite in="hand" operator="in" />
        </filter>
      </defs>
      <g filter="url(#chalk-grain)">
        {strokes.map(([delay, duration, width, d]) => <path key={delay} d={d} strokeWidth={width} pathLength="1"
          style={{ animationDelay: delay + "ms", animationDuration: duration + "ms" }} />)}
      </g>
    </svg>
  </p>;
}
