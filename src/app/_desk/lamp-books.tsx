"use client";

import { memo } from "react";
import { Editable, Layer, useDeskLayout } from "./editable";
import type { EditableId } from "./editable-ids";

type Book = {
  id: EditableId;
  title: string;
  author: string;
  width: number;
  height: number;
  paper: string;
  ink: string;
};

// Top to bottom.
const books: Book[] = [
  {
    id: "lamp-book-gottlieb", title: "Maybe You Should Talk to Someone", author: "Lori Gottlieb",
    width: 182, height: 34, paper: "#efd05b", ink: "#342229",
  },
  {
    id: "lamp-book-ward", title: "Ward D", author: "Freida McFadden",
    width: 174, height: 24, paper: "#1d2934", ink: "#abd2d8",
  },
  {
    id: "lamp-book-lie", title: "Never Lie", author: "Freida McFadden",
    width: 177, height: 24, paper: "#47464c", ink: "#932935",
  },
  {
    id: "lamp-book-none", title: "And Then There Were None", author: "Agatha Christie",
    width: 172, height: 23, paper: "#95302b", ink: "#f3d395",
  },
  {
    id: "lamp-book-orient", title: "Murder on the Orient Express", author: "Agatha Christie",
    width: 175, height: 24, paper: "#e3d0b2", ink: "#8d2a24",
  },
  {
    id: "lamp-book-perry", title: "Friends, Lovers, and the Big Terrible Thing", author: "Matthew Perry",
    width: 196, height: 32, paper: "#344757", ink: "#ede5d4",
  },
  {
    id: "lamp-book-gone", title: "Then She Was Gone", author: "Lisa Jewell",
    width: 187, height: 27, paper: "#b5305d", ink: "#fff2dd",
  },
  {
    id: "lamp-book-family", title: "The Family Upstairs", author: "Lisa Jewell",
    width: 190, height: 29, paper: "#d7a533", ink: "#2c2020",
  },
  {
    id: "lamp-book-mockingbird", title: "To Kill a Mockingbird", author: "Harper Lee",
    width: 197, height: 28, paper: "#f1d07b", ink: "#903823",
  },
  {
    id: "lamp-book-koli", title: "Too Good to Be True", author: "Prajakta Koli",
    width: 191, height: 26, paper: "#79a2bb", ink: "#fff3de",
  },
  {
    id: "lamp-book-housemaid", title: "The Housemaid", author: "Freida McFadden",
    width: 202, height: 25, paper: "#173d76", ink: "#fdd668",
  },
  {
    id: "lamp-book-son", title: "The Perfect Son", author: "Freida McFadden",
    width: 210, height: 26, paper: "#12294f", ink: "#efd27b",
  },
];

const stackWidth = Math.max(...books.map(b => b.width));
const stackHeight = books.reduce((sum, b) => sum + b.height, 0);
const narrow = '"Oswald Variable", "Arial Narrow", sans-serif';

// Each edition has its own typesetting on a 200 × 28 print area. Keep the four
// McFadden books and the two Jewell paperbacks consistent within their sets.
function SpinePrint({ book }: { book: Book }) {
  const { id, ink, author, title } = book;
  switch (id) {
    case "lamp-book-gottlieb":
      return <>
        <g fontFamily="var(--desk-hand)" fontSize="14" fontWeight="650" transform="rotate(-2 50 14)">
          <text x="7" y="12.5">Maybe you should</text>
          <text x="16" y="24">talk to someone</text>
        </g>
        <path d="M105 13l4 -9 5 3 5 -3 -3 10Z" fill="#f6eee0" />
        <path d="M104 12h13v11h-13z" fill="#add4d3" />
        <path d="M117 12l4 -2v10l-4 3Z" fill="#588a93" />
        <text x="129" y="17.5" fill="#813b2c" fontFamily="Georgia,serif" fontWeight="600"
          fontSize="9.5" textLength="54" lengthAdjust="spacingAndGlyphs">LORI GOTTLIEB</text>
        <path d="M187 17l4 -9 3 10h-2l-1 -6 -2 5Z" fill="#913634" />
      </>;
    case "lamp-book-none":
    case "lamp-book-orient": {
      const train = id === "lamp-book-orient";
      return <>
        <g fill={train ? "#342528" : "#f2dfc1"} fontFamily="var(--desk-hand)" fontSize="14" fontWeight="650">
          <text x="6" y="13">Agatha</text><text x="16" y="23">Christie</text>
        </g>
        {train && <path fill="#453131" d="M57 19h17v-9h-6v4h-4v-3h-4v4l-3 1ZM61 10q-10 -4 -15 -5 16 0 15 5" />}
        <g fontFamily="Georgia,serif" fontSize="11.5" fontWeight="600" textAnchor="middle">
          <text x={train ? 131 : 123} y="12" textLength={train ? 96 : 109}
            lengthAdjust="spacingAndGlyphs">{train ? "MURDER ON THE" : "AND THEN THERE"}</text>
          <text x={train ? 131 : 123} y="23" textLength={train ? 100 : 76}
            lengthAdjust="spacingAndGlyphs">{train ? "ORIENT EXPRESS" : "WERE NONE"}</text>
        </g>
        <path d="M188 20q-4 -5 4 -13 0 5 -4 13m2 0q5 -6 5 -10 2 6 -5 10" />
      </>;
    }
    case "lamp-book-perry":
      return <g fontFamily="Georgia,serif">
        <text x="7" y="12" fontSize="11" textLength="111" lengthAdjust="spacingAndGlyphs">Friends, Lovers, and the</text>
        <text x="7" y="23" fontSize="11.5">Big Terrible Thing</text>
        <g fontSize="9" letterSpacing=".7" fill="#dad1c8">
          <text x="129" y="12">MATTHEW</text><text x="129" y="22">PERRY</text>
        </g>
        <path d="M188 10v8m3 -8v8m3 -8v8" stroke={ink} fill="none" />
      </g>;
    case "lamp-book-gone":
    case "lamp-book-family": {
      const gone = id === "lamp-book-gone";
      return <>
        <g textAnchor="middle" fontWeight={gone ? 800 : 600} letterSpacing="1.15" fontSize="12">
          <text x="57" y="13">{gone ? "THEN SHE" : "THE FAMILY"}</text>
          <text x="57" y="24">{gone ? "WAS GONE" : "UPSTAIRS"}</text>
          <g fill={gone ? "#f9cf60" : "#fff7e3"}>
            <text x="148" y="13">LISA</text><text x="148" y="24">JEWELL</text>
          </g>
        </g>
        <ellipse cx="189" cy="14" rx="5.3" ry="8" fill="#da672e" stroke="#291f1d" />
        <ellipse cx="189" cy="14" rx="2.7" ry="5.8" fill="#fff6e6" stroke="#271d19" strokeWidth="1.65" />
      </>;
    }
    case "lamp-book-mockingbird":
      return <>
        <path d="M0 18q11 -4 20 -3l-2 1 -18 4M9 14q-3 -9 4 -7l4 1 -3 1 -2 6 -6 1 -4 4Z" fill="#3f2d20" />
        <g fontFamily={narrow} fontWeight="550">
          <text x="21" y="19.5" fontSize="14.5" textLength="114" lengthAdjust="spacingAndGlyphs">TO KILL A MOCKINGBIRD</text>
          <text x="141" y="19" fontSize="12.5" fill="#40271b">{author}</text>
        </g>
      </>;
    case "lamp-book-koli":
      return <>
        <rect x="12" y="4" width="151" height="20" rx="2" fill="#679fc0" stroke="#406689" />
        <text x="17" y="18" fontSize="14" fontWeight="400" textLength="93" lengthAdjust="spacingAndGlyphs">too good to be true</text>
        <path d="M118 12q3 -4 5 0 -1 3 -5 6 -5 -3 -5 -6 2 -4 5 0" fill="none" stroke={ink} />
        <g fill="#182e4e" fontWeight="750" fontSize="7.5" textAnchor="middle">
          <text x="143" y="13" textLength="31" lengthAdjust="spacingAndGlyphs">PRAJAKTA</text><text x="143" y="21">KOLI</text>
        </g>
        <path d="M167 28q13 -10 14 -24 -6 5 -5 12 -10 -8 -11 -4l8 6 -12 10M168 24q13 -9 20 -6l-6 4Z" fill="#27454a" />
        <path d="M188 10l6 -3v11l-6 3Z" fill="#f2e6ce" />
      </>;
    default: {
      const ward = id === "lamp-book-ward";
      const lie = id === "lamp-book-lie";
      return <g fontFamily={narrow}>
        {ward && <ellipse cx="12" cy="14" rx="11" ry="13" fill="url(#book-light)" />}
        {lie && <path d="M1 9h75M1 19h89M18 1v8m30 -8v8m-17 0v10m31 -10v10M18 19v7m30 -7v7" stroke="#373438" opacity=".21" />}
        <text x={ward ? 59 : 55} y="20.5" fontSize="17" letterSpacing={lie || ward ? "1.6" : ".35"}
          fontWeight="550" textAnchor="middle" textLength={ward ? 61 : lie ? 72 : 99}
          lengthAdjust="spacingAndGlyphs">{title.toUpperCase()}</text>
        <text x="114" y="18" fontSize="10.5" letterSpacing=".65" fill="#e1dcd2"
          textLength="66" lengthAdjust="spacingAndGlyphs">{author.toUpperCase()}</text>
        <path d="M185 10h10v8h-10Zm0 0 10 8m-8 -1 4 -4" stroke={lie ? "#d97166" : ink} fill="none" />
      </g>;
    }
  }
}

const Binding = memo(function Binding({ book }: { book: Book }) {
  const { width, height, ink, paper, id } = book;
  const stock = id === "lamp-book-lie" ? "url(#book-stone)" :
    id === "lamp-book-koli" ? "url(#book-sky)" : paper;
  const curl = width % 3;
  const edge = `M0 .4Q105 -.2 198 .6Q${199 + curl} 14 ${198 - curl} 27.6Q110 28.2 0 27.5Z`;
  return <g pointerEvents="none" aria-hidden="true" transform={`scale(${width / 200} ${height / 28})`}>
    <path d={edge} fill={stock} />
    <g fill={ink} fontFamily="var(--desk-body)">
      <SpinePrint book={book} />
    </g>
    <path d={edge} fill="url(#book-cloth)" opacity=".18" />
    <path d={edge} fill="url(#book-dusk)" />
    <path d={edge} fill="url(#book-sheen)" />
    <path d={`M0 2Q102 .6 197 2Q${198 + curl} 10 ${197 - curl} 24`} fill="none" stroke="#ffe7c8" strokeOpacity=".21" />
    <path d="M0 27Q105 28 198 27" fill="none" stroke="#170f14" strokeOpacity=".67" strokeWidth="1.4" />
  </g>;
});

export default function LampBooks({ x, y }: { x: number; y: number }) {
  const { editing } = useDeskLayout();
  let top = -stackHeight;
  return <g transform={`translate(${x - stackWidth / 2} ${y})`} role="list" aria-label="Diya’s bookshelf">
    <defs>
      <linearGradient id="book-dusk">
        <stop stopColor="#111733" stopOpacity=".38" />
        <stop offset=".63" stopColor="#211a2c" stopOpacity=".22" />
        <stop offset=".95" stopColor="#c0704a" stopOpacity=".15" />
        <stop offset="1" stopColor="#30181b" stopOpacity=".4" />
      </linearGradient>
      <linearGradient id="book-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#120e19" stopOpacity=".76" />
        <stop offset=".12" stopColor="#24181a" stopOpacity=".2" />
        <stop offset=".36" stopColor="#ffdeb2" stopOpacity=".08" />
        <stop offset=".68" stopColor="#e6976a" stopOpacity=".02" />
        <stop offset=".94" stopColor="#281522" stopOpacity=".35" />
        <stop offset="1" stopColor="#160e16" stopOpacity=".7" />
      </linearGradient>
      <linearGradient id="book-stone">
        <stop stopColor="#e0dbcd" /><stop offset=".32" stopColor="#c5c3b9" />
        <stop offset=".64" stopColor="#49474b" /><stop offset="1" stopColor="#21232a" />
      </linearGradient>
      <linearGradient id="book-sky">
        <stop stopColor="#de8e91" /><stop offset=".55" stopColor="#e8a5a2" />
        <stop offset=".85" stopColor="#729fbc" /><stop offset="1" stopColor="#384e68" />
      </linearGradient>
      <radialGradient id="book-light">
        <stop stopColor="#d7ffff" /><stop offset=".23" stopColor="#6c9eae" />
        <stop offset="1" stopColor="#225465" stopOpacity="0" />
      </radialGradient>
      <pattern id="book-cloth" width="96" height="96" patternUnits="userSpaceOnUse">
        <image href="/concepts/desk/books/paper-grain.png" width="96" height="96" />
      </pattern>
      <radialGradient id="book-shadow">
        <stop stopColor="#180a06" stopOpacity=".86" /><stop offset="1" stopColor="#180a06" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx={stackWidth / 2} cy="0" rx={stackWidth / 2} ry="8" fill="url(#book-shadow)" />
    <Layer name="lamp-books">
      {books.map(book => {
        const start = top;
        top += book.height;
        return <Editable id={book.id} key={book.id}>
          <g transform={`translate(0 ${start})`} role="listitem" aria-label={book.title + " by " + book.author}>
            <Binding book={book} />
            {editing && <rect width={book.width} height={book.height} fill="transparent" />}
          </g>
        </Editable>;
      })}
    </Layer>
  </g>;
}
