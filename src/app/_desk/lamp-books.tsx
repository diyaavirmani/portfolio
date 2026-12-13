import { Editable, Layer } from "./editable";
import type { EditableId } from "./editable-ids";

type Ornament = "ivy" | "diamond" | "bloom" | "bands" | "star";
type Book = {
  title: string;
  width: number;
  height: number;
  cover: string;
  foil: string;
  ornament: Ornament;
  script?: boolean;
  id?: EditableId;
};

// Bottom to top. Keep the original six editor handles when adding more recommendations.
const BOOKS: Book[] = [
  { title: "Order of the Phoenix", id: "lamp-book-phoenix", width: 202, height: 33, cover: "#894529", foil: "#ffcd74", ornament: "diamond", script: true },
  { title: "The Perfect Son", width: 191, height: 17, cover: "#ae634a", foil: "#ffe0a2", ornament: "bands" },
  { title: "To Kill a Mockingbird", id: "lamp-book-mockingbird", width: 210, height: 32, cover: "#2a4935", foil: "#f9c86d", ornament: "ivy", script: true },
  { title: "It Ends with Us", id: "lamp-book-it-ends", width: 199, height: 22, cover: "#ffddca", foil: "#994d36", ornament: "bloom", script: true },
  { title: "Maybe You Should Talk to Someone", id: "lamp-book-gottlieb", width: 206, height: 29, cover: "#efba92", foil: "#643518", ornament: "star" },
  { title: "The Fine Print", width: 191, height: 28, cover: "#f4dfbc", foil: "#a26431", ornament: "diamond", script: true },
  { title: "The Love Hypothesis", width: 192, height: 26, cover: "#eeb692", foil: "#774029", ornament: "ivy", script: true },
  { title: "The Housemaid", id: "lamp-book-housemaid", width: 175, height: 19, cover: "#8b5129", foil: "#ffdb93", ornament: "bands" },
  { title: "Better Than the Movies", width: 179, height: 21, cover: "#b8735c", foil: "#ffe39d", ornament: "bloom" },
  { title: "Then She Was Gone", id: "lamp-book-gone", width: 147, height: 20, cover: "#773a29", foil: "#ffdda9", ornament: "bands" },
  { title: "Final Offer", width: 145, height: 20, cover: "#93542c", foil: "#ffcf82", ornament: "star", script: true },
  { title: "And Then There Were None", width: 139, height: 27, cover: "#67301c", foil: "#ffcc71", ornament: "ivy" },
  { title: "The Family Upstairs", width: 156, height: 22, cover: "#d2aa7b", foil: "#553121", ornament: "bloom", script: true },
  { title: "Terms and Conditions", width: 153, height: 23, cover: "#ecd1aa", foil: "#814b30", ornament: "diamond", script: true },
  { title: "Never Lie", width: 158, height: 14, cover: "#6b371f", foil: "#ffcd77", ornament: "bands" },
  { title: "Twisted Love", width: 154, height: 22, cover: "#b4784d", foil: "#ffdc97", ornament: "diamond" },
  { title: "Goblet of Fire", width: 131, height: 22, cover: "#ffe0b1", foil: "#9f5d24", ornament: "ivy", script: true },
];

const STACK_WIDTH = Math.max(...BOOKS.map(book => book.width));

function Tooling({ type }: { type: Ornament }) {
  switch (type) {
    case "bands": return <path d="M-4 -7V7 M1 -7V7 M6 -7V7" strokeWidth="2.2" />;
    case "diamond": return <path d="M-8 -9V9 M-5 -9V9 M-5 0L2 -7L9 0L2 7Z M2 -9V-7M2 7V9" />;
    case "bloom": return <path d="M0 -3C-8 -10 -11 1 -4 1C-10 9 0 9 0 4C3 11 10 6 5 1C12 1 8 -9 3 -4C5 -11 -3 -11 0 -3ZM0 0h1" />;
    case "ivy": return <g>
      <path d="M-8 -10V10M-5 -10V10M6 10Q-3 0 6 -9" />
      <path fill="currentColor" d="M2 4Q-4 3 -3 -2Q2 -1 2 4M2 0Q2 -5 9 -5Q8 0 2 0M4 6Q5 2 10 3Q9 7 4 6M3 -5Q-2 -6 0 -10Q4 -9 3 -5" />
    </g>;
    case "star": return <path fill="currentColor" d="M0 -8Q1 -1 6 0Q1 1 0 8Q-1 1 -6 0Q-1 -1 0 -8" />;
  }
}

function Spine({ id, book, cy }: { id?: EditableId; book: Book; cy: number }) {
  const { title, width, height, foil, cover, script, ornament } = book;
  // Every spine starts at the left edge of the stack.
  const offset = (width - STACK_WIDTH) / 2;
  const w = width / 2, h = height / 2;
  // A slight bow in the binding and uneven ends keep the stack hand-drawn.
  const edge = `M${-w+3} ${-h} Q0 ${-h-1} ${w-2} ${-h} Q${w+3} 0 ${w-2} ${h} Q0 ${h+1} ${-w+2} ${h} Q${-w-3} 0 ${-w+3} ${-h}Z`;
  const size = Math.min(height * .78, script ? 22 : 14);
  const words = title.split(" ");
  const lines = title.length > 22 ? [words.slice(0, 3).join(" "), words.slice(3).join(" ")] : [title];
  const spine = <g transform={`translate(${offset} ${cy})`}>
    <path d={edge} fill={cover} stroke="#49241c" strokeLinejoin="round" strokeWidth="2.1" />
    <path d={edge} fill="url(#book-cloth)" opacity=".28" />
    <path d={`M${-w+5} ${-h+2} Q0 ${-h+1} ${w-4} ${-h+2}`} fill="none" stroke="#ffe7bc" opacity=".37" />
    <g color={foil} stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {[-1, 1].map(side => <g key={side} transform={`translate(${side * (w - 17)} 0) scale(${-side * Math.min(1, height / 26)} ${Math.min(1, height / 26)})`}>
        <Tooling type={ornament} />
      </g>)}
    </g>
    <g fill={foil} fontFamily={script ? "var(--desk-hand)" : "var(--desk-body)"} fontWeight={script ? 700 : 800} textAnchor="middle">
      {lines.map((line, i) => {
        const fontSize = lines.length > 1 ? height * .39 : size;
        const label = script ? line : line.toUpperCase();
        const length = Math.min(width - 62, fontSize * label.length * (script ? .46 : .68));
        return <text key={i} fontSize={fontSize} textLength={length} lengthAdjust="spacingAndGlyphs"
          y={fontSize * (.34 + (i - (lines.length - 1) / 2) * 1.07)}>{label}</text>;
      })}
    </g>
    <path d={edge} fill="url(#book-sheen)" />
  </g>;
  return id ? <Editable id={id}>{spine}</Editable> : spine;
}

export default function LampBooks({ x, y }: { x: number; y: number }) {
  let top = 0;
  return <g transform={`translate(${x} ${y})`}>
    <defs>
      <linearGradient id="book-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#42180e" stopOpacity=".14" />
        <stop offset=".18" stopColor="#ffe7b4" stopOpacity=".11" />
        <stop offset=".54" stopColor="#ffd99c" stopOpacity="0" />
        <stop offset="1" stopColor="#3e170d" stopOpacity=".34" />
      </linearGradient>
      <pattern id="book-cloth" width="96" height="96" patternUnits="userSpaceOnUse">
        <image href="/concepts/desk/books/paper-grain.png" width="96" height="96" />
      </pattern>
      <radialGradient id="book-shadow"><stop stopColor="#180a06" stopOpacity=".86" /><stop offset="1" stopColor="#180a06" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="0" cy="0" rx={STACK_WIDTH / 2} ry="8" fill="url(#book-shadow)" />
    <Layer name="lamp-books">
      {BOOKS.map(book => {
        const cy = top - book.height / 2;
        top -= book.height - 1;
        return <Spine key={book.title} id={book.id} book={book} cy={cy} />;
      })}
    </Layer>
  </g>;
}
