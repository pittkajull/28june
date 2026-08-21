/**
 * Photo gallery configuration.
 *
 * HOW TO ADD YOUR OWN PHOTOS
 * 1. Drop the image files into `src/assets/photos/`
 * 2. Set each entry's `file` below to the exact filename (e.g. 'beach.jpg')
 * 3. That's it — no component needs to change.
 */

// Vite resolves every image in the photos folder at build time.
const discovered = import.meta.glob(
  './assets/photos/*.{jpg,JPG,jpeg,JPEG,png,PNG,webp,WEBP,avif,AVIF,gif,GIF}',
  { eager: true, query: '?url', import: 'default' },
)

/** filename -> resolved url */
const byFilename = Object.fromEntries(
  Object.entries(discovered).map(([path, url]) => [
    path.split('/').pop(),
    url,
  ]),
)

/**
 * The memory notes. `caption` shows on the back of each polaroid.
 * Based on real stories from our time together.
 */
const entries = [
  {
    file: 'ayunan.jpg',
    alt: 'Ayunan favorit di pantai',
    date: 'our swing by the sea',
    caption:
      'This was your favorite swing — wooden, hanging from an old tree with the beach in the background. You loved it when I pushed you higher. I still remember the sound of your laughter mixing with the waves. Some of my happiest moments were just standing behind you, pushing gently, watching you smile at the horizon.',
  },
  {
    file: 'motor.jpg',
    alt: 'Bareng di motor pulang sekolah',
    date: 'the ride home, always together',
    caption:
      'After school, every single day — we rode together. Back then in high school, going home meant going together. We would ride to wherever we wanted, no plan, just us and the road. So many memories were made on this bike. The conversations, the detours, the laughter. This was our freedom.',
  },
  {
    file: 'handpainting.jpg',
    alt: 'Handpainting di canvas',
    date: 'the surprise that made my day',
    caption:
      'We painted our hands and pressed them onto a canvas you bought — but we messed up the first try, so we had to do it all over again. What I did not know was that you bought that canvas without me knowing, just to surprise me. I was so happy I could not even explain it. You always knew how to make me feel special.',
  },
  {
    file: 'niceso.jpg',
    alt: 'Ngeshop di NiceSo',
    date: 'our go-to store',
    caption:
      'Whenever we needed something, the answer was always NiceSo. It became our place — walking through the aisles, picking things out, laughing at random stuff on the shelves. NiceSo holds more memories than it probably knows. Every time I pass by one, I think of you.',
  },
  {
    file: 'labaik.jpg',
    alt: 'Makan di Labaik',
    date: 'the most sacred restaurant',
    caption:
      'If we did not know what to eat, we went to Labaik. Geprek? Labaik. Something nice? Labaik. This place became almost sacred for us. It was never just about the food — it was about sitting across from you, sharing a meal, talking about everything and nothing. Our most ritual place.',
  },
  {
    file: 'miegoyang.jpg',
    alt: 'Makan mie di Mie Goyang',
    date: 'with the funny filter you made me wear',
    caption:
      'Mie Goyang — back when Serang did not have Gacoan yet, so this was our go-to for a good bowl of noodles after school. And yes, this photo had that girl filter on me because you insisted. You thought it was hilarious. I looked ridiculous, but honestly? I loved that you made me laugh that hard.',
  },
  {
    file: 'butas.jpg',
    alt: 'Foto buku tahunan sekolah',
    date: 'matching outfits, matching energy',
    caption:
      'School yearbook photo day. We wore matching grey outfits — I even bought a grey blazer just for this, knowing I would probably only wear it once. But it did not matter, as long as we matched. This photo means more to me than it looks. It was us, proper and polished, standing side by side.',
  },
  {
    file: 'alunalun.jpg',
    alt: 'Nongkrong di alun-alun',
    date: 'after school hangouts',
    caption:
      'Alun-alun. Not the most exciting place on its own, but it was our spot after school. We would grab snacks, sit there, and just talk — about school, about life, about everything. Those quiet conversations meant more than any grand gesture ever could.',
  },
]

const listedFiles = new Set(entries.map((e) => e.file).filter(Boolean))

// Images in the folder that no entry claims — appended so nothing is lost.
// Exclude 'last.jpg' as it is handled separately below.
const unlisted = Object.keys(byFilename)
  .filter((name) => !listedFiles.has(name) && name !== 'last.jpg')
  .sort()
  .map((name) => ({
    file: name,
    alt: 'A photo of us',
    date: '',
    caption: '',
  }))

export const photos = [...entries, ...unlisted].map((entry, index) => {
  const src = entry.file ? byFilename[entry.file] : undefined
  return {
    id: entry.file || `slot-${index + 1}`,
    src: src || undefined,
    isPlaceholder: !src,
    alt: entry.alt || 'A photo of us',
    date: entry.date || '',
    caption: entry.caption || '',
    rotation: [-4.5, 3.2, -2.4, 5, -3.6, 2.1, -5.2, 3.9][index % 8],
  }
})

/**
 * The final photo — landscape, special. This is the last photo we ever took
 * together before everything changed. It sits below the main gallery
 * as a standalone, larger piece.
 */
export const lastPhoto = (() => {
  const src = byFilename['last.jpg']
  if (!src) return null
  return {
    id: 'last',
    src,
    alt: 'Our last photo together',
    date: 'the last one',
    caption:
      'This is the last photo we ever took together. After this, everything changed — I went to Malang, you stayed in Serang. The distance did not just separate us physically; it separated our souls. This photo holds the weight of everything we were, and everything we would never become again. Looking at it still hurts, but I would not trade the memory for anything.',
  }
})()

export default photos
