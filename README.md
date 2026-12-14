# Diya Virmani’s desk

An interactive portfolio set at my desk in New Delhi. Press any letter of my name in “Who’s Diya?” to meet me, or open About, Experience, Stack or Contact from the navigation. Click the speaker to pick a song or take a pen from the mug to leave a note in my private inbox.

On a phone, swipe across the desk. Press ⌘K or Ctrl+K to find a section or desk action by name. Tab moves across the links and interactive desk objects. Enter or Space activates an object. Inside a card, use the left and right arrows to change sections and Escape to return to the desk. Viewers who prefer reduced motion get a still scene.

Built with Next.js, React and CSS modules. Originally scaffolded from the [pFolio template](https://github.com/mohakchakraborty2004/pFolio).

## Run locally

```bash
npm ci
npm run dev -- --hostname 127.0.0.1 --port 4317
```

Open http://127.0.0.1:4317/.

## Where things live

- `src/app/page.tsx`: the homepage; it renders the desk.
- `src/app/_desk/`: everything in the room (`desk.tsx` and one file per object), the navbar panels (`site-panels.tsx`) and the site's content (`content.ts`, built on `src/lib/portfolio.ts`).
- `src/app/_desk/desk-layout.json`: where each object sits. Edit mode writes this file.
- `src/app/diary/`: Diya's private diary of visitor notes, and the visitor log at `/diary/visitors`.
- `src/app/api/`: routes for saving the layout (development only), visitor notes, anonymous visit stats and the calendar.

## Edit mode (development only)

Open http://127.0.0.1:4317/?edit=1 in a desktop browser and choose the pencil beside the navigation links. Click any object to move, resize, rotate, hide or delete it, then **Save layout** to write `desk-layout.json`. The button and the save route don't exist in production builds.

## The diary

When Notion is connected, new notes go straight into a private database. Create a table with **Note** (title), **From** (text), and **Received** (date). Sort by Received descending and enable cell wrapping. Give an internal Notion connection permission to insert content in that database only. Add the two server variables below and redeploy. Keep the token out of source control.

The form confirms delivery after Notion returns a page ID. A failed submission keeps the draft until the visitor reloads or leaves the page. Opening their email app is optional.

Without Notion, the desk uses Redis when configured, or a file in development. These older notes and anonymous visit stats are available at `/diary`. The diary is open in development and requires a password in production.

## Environment variables (production)

| Variable | What it does |
| --- | --- |
| `NOTION_TOKEN` | Internal connection token stored as a server secret. |
| `NOTION_DATA_SOURCE_ID` | ID of the data source inside the private notes database. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) | Redis storage for visit stats and for notes when Notion isn't configured. |
| `DESK_DIARY_PASSWORD` | Password for `/diary`. Without it, the diary returns "not found" in production. |
| `DESK_CALENDAR_ICS_URL` | Optional. The public iCal address of a Google Calendar Diya deliberately made public; its events show on the desk calendar (date and title only). Never use the "secret address". |

Run `node --test tests/notion-inbox.test.mjs` with Node 22.18+ to check the Notion payload and delivery handling with simulated responses.

## Scene assets

The original-size sunset and rain artwork is under `artwork/`. The desk loads the sunset WebP and smaller copies of the desk objects and prints from `public/concepts/desk/thumbs/`. The [Pinterest reference](https://in.pinterest.com/pin/1093952565780532234/) inspired the hand lettering and curved arrows around the four keys spelling DIYA, drawn with inline SVG and CSS.

Cards render on first visit and retain their scroll position between tabs. Lenis loads on demand for scrollable cards with a fine pointer. The desk panorama, touch input, keyboard navigation and reduced-motion mode use native scrolling.

## Third-party images and media

Some pictures in `public/concepts/desk/` come from elsewhere: the Pinterest prints (Messi, Dear Zindagi, Snoopy, Taylor Swift, the gym card, the Octocat), the All Too Well poster, the album and book covers, the macOS wallpaper, the Sprite can photo and the key clicker photo. Check you have the right to use each one before publishing. Songs play through Spotify's official embeds and are not hosted here.
