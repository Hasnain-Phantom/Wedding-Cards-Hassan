# Valima Invitation — Hassan Arshad

An animated, mobile-first wedding (Valima) invitation website.

**Live:** https://hassanweddinginvitation.vercel.app
(no bride name version: https://hasanweddinginvitation.vercel.app)

## What's inside

- Preloader, then an envelope with a wax seal: "Tap to open"
- Invitation page with names, date, venue, map link and event timings
- Parchment letter that unrolls as you scroll
- Families, event cards, scratch-the-heart date reveal with a live countdown
- Notes & duas form that folds into an envelope and saves to a Google Sheet
- Closing blessing with lanterns you can release, background music with a mute button

Built with plain HTML, CSS and JavaScript plus [GSAP](https://gsap.com) (ScrollTrigger, Observer).
All artwork is drawn as SVG in `js/art.js`.

## Files

| Path | What it is |
|---|---|
| `index.html` | the page |
| `css/style.css` | styles |
| `js/art.js` | SVG artwork |
| `js/main.js` | animations, scratch card, countdown, form, music |
| `audio/alfaz.mp3` | background music |
| `og-invited.jpg`, `og/og-card.html` | link-preview image and its design |
| `rsvp-google-sheet/Code.gs` | Google Apps Script that stores notes in a Google Sheet |
| `tools/build-no-bride.js` | builds the version without the bride's name into `sites/` |

## Run locally

```
npx http-server . -p 5173
```

## Deploy

```
npx vercel deploy --prod
```

For the no-bride-name version:

```
node tools/build-no-bride.js
cd sites/hasanweddinginvitation && npx vercel deploy --prod
```

Made with ❤ by [Hasnain Ahmed](https://www.instagram.com/hii.hasnain/)
