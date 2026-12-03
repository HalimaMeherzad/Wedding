# Halima & Rafi — React + Express Wedding Website

## Stack
- React + Vite + JavaScript/JSX (no TypeScript)
- Express backend
- MongoDB via Mongoose
- Nodemailer email notifications (optional SMTP setup)

## Install
```bash
npm install
```

## Configure backend
Copy `.env.example` to `.env` and set:
- `MONGODB_URI`: MongoDB Atlas connection string
- `NOTIFY_EMAIL`: your email address to receive every RSVP
- `SMTP_USER` and `SMTP_PASS`: Gmail sender account and Google App Password (or another SMTP provider)

Never publish `.env` or commit it to GitHub.

## Run locally
Open two terminals in the project folder.

Terminal 1 — API:
```bash
npm run server
```

Terminal 2 — React:
```bash
npm run dev
```

Vite forwards `/api` requests to the Express server on port 5000.

## Production
```bash
npm run build
```
Deploy the frontend and backend, set the environment variables in your hosting provider, and configure the frontend API URL/proxy for production.

## Wedding details currently set
- Couple: Halima Mehrzad & Rafi Huryat
- Date: 18 December 2026, 17:00 Kabul time
- Venue: Almas Continental, Kabul (Google Maps search/embed; verify exact venue pin before sharing)

## Important
- RSVP submissions are stored in MongoDB and emailed to `NOTIFY_EMAIL` only after you configure the `.env` variables.
- The supplied YouTube song (`19StO6rP_Q8`) is started when the visitor opens the invitation by clicking the wax seal, and can be paused/resumed with the music button. Browser autoplay restrictions mean audible autoplay before any user interaction cannot be guaranteed; the seal click is used as the first interaction.
- Scroll reveal uses IntersectionObserver; schedule cards have subtle hover effects.
- The site opens with a burgundy invitation envelope and wax seal; clicking the seal reveals the website.
- The hero uses the royal swan artwork; Our Story uses the veiled bride and groom image; the venue section uses the generated Almas Continental hall image.
- The countdown is a minimal four-part display. The schedule includes Guest Reception, Henna Night, Nikah Ceremony, Dinner, and End of Celebration.
- Hotel details are shown over the hall photo, with a Google Maps directions link below; no embedded map panel is displayed.
- Dress Code section is removed and replaced by Islamic reflections based on Quran 30:21 and Jamiʿ at-Tirmidhi 3895.


Final visual update: the invitation entrance uses the approved burgundy floral velvet curtain artwork. The two image-backed curtain panels slide apart on click to reveal the website. Displayed couple name order is Rafi & Halima.

Typography and hero refinement: Rafi & Halima is explicitly kept left-to-right in all three languages; Dari and Pashto use Noto Nastaliq Urdu with increased line spacing for legibility; the decorative circular outlines at the hero edges have been removed.

The opening invitation curtain is rendered as real 3D cloth meshes with Three.js (subdivided geometry, velvet shading, lighting, fold depth, and animated outward gathering). It is not a static split image. Run `npm install` after updating dependencies.


## Approved burgundy curtain reference recreation

The opening curtain has been rebuilt as a Three.js scene to follow the supplied reference composition: deep burgundy velvet panels with a sweeping draped inner edge, procedural 3D roses and ivory blossoms at the corners, warm champagne-gold lighting, centered invitation typography, and a circular play-style open control. The supplied reference is not used as a flat curtain background. The curtain panels are subdivided 3D meshes and animate outward when the visitor opens the invitation.


## Hero video update

The opening curtain screen and its Three.js curtain component have been removed completely. The supplied `royal-swans-hero.mp4` is now the hero background video, configured to autoplay muted, loop, and play inline on mobile. The hero displays the names in English plus localized Dari/Pashto script. Dari text uses Noto Nastaliq Urdu with tuned line-height and word spacing for cleaner shaping. The separate music control remains available because browsers generally block autoplay with sound until a visitor interacts with the page.
