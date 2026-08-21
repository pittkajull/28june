# For Amalia — 19 Years of Wonder

A single-page, scroll-driven birthday site built as a personal gift. Seven
sections, each one gated behind a small interaction so nothing arrives all at
once — plus an eighth bonus section that only appears if you add a song.

---

## Running it

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

To build a version you can upload anywhere:

```bash
npm run build      # output lands in dist/
npm run preview    # check the built version locally
```

The dev server is started with `host: true`, so you can also open it on your
phone using the Network URL it prints — worth doing, since this will most
likely be read on a phone.

---

## The two things you'll want to change

### 1. Photos → `src/assets/photos/`

Drop your images in that folder, then open **`src/photos.js`** and set each
entry's `file` to the filename:

```js
{
  file: 'us-at-the-beach.jpg',
  alt: 'Amalia at the beach',
  date: 'last summer',
  caption: 'You said the water was too cold. You went in anyway.',
},
```

- Entries left as `file: null` render a soft placeholder polaroid, so the
  gallery looks finished even before you've added anything.
- Images you drop in that aren't listed get appended automatically.
- Add or remove entries freely — the grid reflows. 8 slots are set up now;
  6–10 looks best.
- The `caption` is what appears on the back when the polaroid is tapped.

### 2. All the words → `src/content.js`

Every line of text on the site lives in that one file — the letter, the
birthday wish, the seven wish cards, the apology, the closing, every button
label and hint. Nothing is hardcoded in a component, so you can rewrite any of
it without touching logic.

The draft copy is written to be sincere rather than dramatic. **Read the
apology section (`apology.body`) carefully and make it yours** — that one
especially should sound like you and not like a template.

### Optional: music → `public/music/`

Drop in an MP3 named exactly `theme.mp3`. Two things appear on their own once
the file exists, and stay hidden if it doesn't:

- the **floating button** in the bottom-right corner, and
- the **"Bonus Track" vinyl section**, where she can tap the record to put it on.

Both control the *same* song — start it from either one and the other updates to
match, so it can never play over itself. Music is **off until she taps it** — it
never autoplays. Keep the file under about 5MB so it loads quickly on data.

---

## The sections

| # | Section | The interaction |
|---|---------|-----------------|
| 1 | Landing | Her name arrives letter by letter; tap the prompt to begin |
| 2 | Envelope | Tap the envelope → seal pops, flap swings open, folded letter rises out and unfolds |
| 3 | Memories | Polaroids fade in scattered on scroll; tap one to flip it and read the note on the back |
| 4 | Cake | Tap the cake → 19 candles go out with smoke, confetti fires, the birthday message unfolds |
| 5 | Wishes | Seven folded notes; tap to open one at a time, or open all |
| — | Bonus Track | *Only if you added music.* Tap the record; the tone arm drops and the song starts |
| 6 | Apology | Dimmer light, a lock that must be tapped before the note appears |
| 7 | Closing | A candle she can leave lit, a private wish box, and the signature |

---

## Notes on how it's built

**Stack** — React 18 + Vite, Tailwind for styling, GSAP + ScrollTrigger for
scroll choreography, Framer Motion for component interactions,
canvas-confetti for the cake.

**Nothing is lost if animation fails.** GSAP is imported lazily and elements
are only hidden *after* it confirms it loaded — so if the bundle fails, the
page renders as plain readable content instead of blank. Each section is also
wrapped in an error boundary, so a failure in one section leaves the other six
intact rather than blanking the page. The envelope and cake skip straight to
their opened state if GSAP is unavailable.

**Reduced motion is respected.** With the OS setting on, the floating petals
don't render at all, flames stop flickering, and every reveal becomes a plain
fade. Every interaction still works.

**Accessibility.** Interactions are real `<button>`s, so they work by tap,
click, Enter and Space. Photos have alt text, the flip state is exposed via
`aria-pressed`, expanding cards via `aria-expanded`/`aria-controls`, and
decorative motifs are `aria-hidden`.

**Mobile.** The cake is sized in `vw` so it shrinks rather than overflowing on
narrow phones, gallery images are lazy-loaded, and the particle layer is
CSS-composited (no per-frame JavaScript) to keep phones cool.

**The wish box is genuinely private.** It writes to `localStorage` on her own
device and is never sent anywhere — there's no backend, no analytics, no
network calls in this project at all.

---

## Where things live

```
src/
  content.js        all copy — edit this for text
  photos.js         gallery config — edit this for photos
  App.jsx           section order + error boundaries
  index.css         palette wash, paper grain, ambient keyframes
  components/
    Hero.jsx  EnvelopeLetter.jsx  PhotoGallery.jsx  CakeSection.jsx
    WishCards.jsx  VinylSection.jsx  VinylPlayer.jsx
    ApologySection.jsx  ClosingSection.jsx
    ambient/        floating petals, fairy lights
    ui/             Section shell, music toggle, error boundary
  hooks/            useScrollReveal, usePrefersReducedMotion,
                    useBackgroundMusic
  lib/              lazy GSAP loader, confetti, shared audio source
  assets/photos/    ← your images go here
```
