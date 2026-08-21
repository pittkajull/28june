PHOTOS GO HERE
==============

Drop your image files into this folder (`src/assets/photos/`).

Then open `src/photos.js` and set each entry's `file` to the filename:

    {
      file: 'us-at-the-beach.jpg',      <-- exact filename, including extension
      alt: 'Amalia at the beach',
      date: 'last summer',
      caption: 'You said the water was too cold. You went in anyway.',
    },

Supported: .jpg .jpeg .png .webp .avif .gif

Good to know
------------
- Any entry still set to `file: null` shows a soft placeholder polaroid, so the
  gallery always looks finished while you're still collecting photos.
- Any image you drop in here that isn't listed in photos.js gets appended to the
  end of the gallery automatically (without a caption).
- Add or remove entries freely — the grid reflows on its own.
- Square-ish photos look best in the polaroid frames. Others are center-cropped.
- Keep files under ~1 MB each so the page stays quick on mobile data.
