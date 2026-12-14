# Mohamed Mahmood — portfolio site (v2)

A hand-written static site: no build step, no frameworks, no external fonts or CDNs.
Open `index.html` and it runs. Everything on the page comes from real work in his
portfolio PDF; nothing is invented.

## Files

```
index.html      the page shell (nav, hero, sections, deck dialog)
styles.css      all the design and motion
data.js         ALL the content: projects, slides, copy samples, tools, steps
app.js          renders the cards from data.js and runs the motion
assets/work/    every page of the portfolio PDF as webp: p01…p25 at 1800px,
                p01-sm…p25-sm at 1100px (cards use the small ones)
assets/img/     portrait.webp (the hero photo, lifted from the PDF cover)
assets/…pdf     his current portfolio PDF, linked from the buttons
```

## Adding or replacing work (when the new Canva export arrives)

1. Export the Canva pages as images (webp or jpg), drop them in `assets/work/`.
   The pages are referenced by PDF page number (`p07.webp`), so a new export means
   renumbering the slides in `data.js` to match the new page order.
2. Open `data.js` and add a project to `projects`:

```js
{
  id: "almarai",                       // any unique slug
  cat: "client",                       // client | course | own  (drives the filter chips)
  tag: "Client work",                  // the small label on the card
  title: "المراعي",
  sub: "One line about what the work was.",
  cover: "assets/work/p07-sm.webp",    // the card image (the -sm version)
  coverAlt: "What the card image shows",
  fit: "contain",                      // contain = whole design visible, cover = fill the frame
  slides: [
    { src: "assets/work/p07.webp", alt: "…", cap: "Caption under this slide." }
  ],
  links: [ { label: "See the post", url: "https://…" } ]   // optional
}
```

Save, refresh. The card, its slide count, the filter and the slide viewer all follow.

To swap a single image, keep the file name and overwrite the file.
To change the copy samples, edit `frameworks`. To change the tools, edit `tools`
(each has a `mark`, a `name`, a `use` and a `color`).

## Motion

- Cards and section heads drop in from below and pop into place as they scroll in
  (IntersectionObserver, ~24px + 0.98 scale, 0.7s).
- Cards tilt a few degrees toward the pointer on desktop.
- Two marquee strips run continuously in opposite directions.
- Three colour blobs drift and rotate behind the hero and the contact block.
- Card labels carry a slow shimmer; process dots pulse.
- All of it is transform/opacity only, so it stays smooth on a phone.
- `prefers-reduced-motion: reduce` turns every animation off and shows all content.

## The slide viewer

Clicking a card opens the real portfolio page, not a mockup.

- Desktop: a centred dialog with arrows either side, ← → keys, and Esc to close.
- Phone: a bottom sheet with the step arrows in the header, swipe left/right to step,
  and Esc/Close to dismiss.
- Tap the page image to zoom it to 230% (the sheet goes full screen and scrolls);
  tap again to come back.
- Every slide has an "Open full size ↗" link, and projects with live posts also link
  out to the Facebook page, the reel or the post itself.

## Publishing

GitHub Pages, repo `melshaer1987-alt/portfolio`. Copy the **contents** of this folder
into the repo root (not the folder itself) and push to the branch Pages serves.
`index.html` must sit at the repo root.

## Checks done

- Desktop 1440×900 and phone 390×844, full page and card-open states, inspected.
- No console errors, no failed requests, no network calls at all.
- Every card opens, every slide steps forward and back, Esc and the backdrop close it.
- Reduced motion: every animated block renders visible.
