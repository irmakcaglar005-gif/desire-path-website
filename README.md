# Desire Path VIP — website (React)

The public website for **Desire Path**, a Vertically Integrated Project (VIP) research team at NYU that uses tabletop role-playing games to help newcomers find belonging in New York.

Built with **React 18 + Vite + React Router** from the team's high-fidelity Figma prototype. Live at **https://irmakcaglar005-gif.github.io/desire-path-website/** once GitHub Pages is turned on (see below).

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # once
npm run dev      # starts a local site at http://localhost:5173/desire-path-website/
npm run build    # production build into dist/
```

## Project structure

```
src/
  main.jsx               entry: router + global styles
  App.jsx                routes, page titles, scroll-to-top / #anchor handling
  styles.css             all styles; colors, fonts and spacing are CSS variables at the top
  config.js              Google Form settings for the contact form
  data/content.js        lists of content: teams, people, decks, phases, quotes…
  components/
    Nav.jsx              sticky nav + mobile/iPad menu
    Footer.jsx
    Contact.jsx          contact form with validation and "sent" state
    DesirePath.jsx       the orange path + walking figure
    Ui.jsx               Hero, SectionHead, Card, Board, Chips, SessionZero
    Logo.jsx, DeckIcon.jsx
  pages/                 Home, Game, People, Map, Theory, Experiences, NotFound
public/
  img/board.jpg          the board game image
  favicon.svg
```

| URL | Page |
| --- | --- |
| `/` | Home |
| `/game` | The Game — decks, traits, the turn loop, a sample turn |
| `/people` | People — instructors, team leads, team filters |
| `/map` | The Map — multiplayer board, corners, life zones, compass |
| `/theory` | Theory — framework, bleed & proxies, Summer 2026 research, measures |
| `/experiences` | Experiences & Awards — timeline, recognition, quotes |

## The walking figure

`src/components/DesirePath.jsx` draws the orange path behind every page and moves the walker along it as you scroll:

- the path is rebuilt to fit the page on every route change, resize and content change;
- the walker always stays on screen (about a quarter of the way down at the top of the page, three quarters by the bottom), faces the direction he's walking and turns around when you scroll back up;
- arms and legs swing only while he's moving, and the walked part of the trail turns solid orange;
- every turn of the path is a **stop with an NYC landmark** (Washington Square Arch, Empire State Building, Chrysler Building, Statue of Liberty, Flatiron, Brooklyn Bridge, One WTC, Grand Central, Unisphere, Wonder Wheel). Each stop looks for the nearest empty spot so landmarks never cover text or cards; on laptops they sit in the side margins. The landmark lights up when he arrives;
- in **dark sections** the road becomes a river (alternating **East River** and **Hudson River**) and he rows across in a little boat; in **orange sections** he floats down on a **parachute**;
- a short trail of footprints follows him, so the road still reads where the path passes behind cards;
- with "Reduce motion" on, he still follows the scroll but without the walking animation.

To add or reorder landmarks, edit `src/data/landmarks.js` (each one is a small SVG drawing on a 120 × 160 canvas).

## Interactive extras

- **NYC quiz** (Home page, `src/components/NycQuiz.jsx`): 5 questions per round, rated out of 5. Questions come from a bank of 36 in `src/data/quiz.js`; each browser works through the bank before any question repeats, and answer options are shuffled every time. Add questions to the list to make it longer.
- **Draw a card** (Game page, `src/components/ScenarioDraw.jsx`): visitors draw one of the team's 89 scenarios from *Potential Scenarios.xlsx* (`src/data/scenarios.json`), pick a response and see its trait changes. To update the scenarios, re-export the spreadsheet into that JSON file.

## Responsive

- **Mobile** (< 640px): compact nav with menu button, one column, people in two columns.
- **iPad** (640–1023px): compact nav + "Contact us", two-column grids, side-sheet menu.
- **Laptop** (≥ 1024px): full nav, three- and four-column grids.

## Publish with GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and publishes the site on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Then push any change (or run the workflow from the **Actions** tab). The site appears at `https://<username>.github.io/desire-path-website/`.

If you rename the repository, change `base` in `vite.config.js` and the favicon path in `index.html` to match.

## Edit content

- Text in lists (teams, people, decks, quotes, phases…) lives in `src/data/content.js`.
- Page-specific text lives in `src/pages/*.jsx`.
- **Member photos:** put the file in `public/img/people/` and add `photo: "img/people/name.jpg"` to that person in `content.js`. People without a photo show their initials.

## Connect the Google Form

The contact form validates input and shows a "Thanks — we got it" confirmation. To send responses to the team's Google Form, fill in `src/config.js`:

```js
export const DP_CONFIG = {
  googleFormUrl: "https://forms.gle/your-form",
  googleFormAction: "https://docs.google.com/forms/d/e/FORM_ID/formResponse",
  entries: { name: "entry.111", email: "entry.222", interest: "entry.333", message: "entry.444" },
};
```

To find the entry IDs: open the Google Form → ⋮ → **Get pre-filled link**, fill each answer, click **Get link**, and copy the `entry.NNNN` names. The "interest" question should be multiple choice with *Play-testing*, *Joining the VIP*, *Research collaboration* and *Other*.

## Still to add

- Member photos, session photos and card-deck photos (initials and grey placeholders for now).
- Awards, presentations and grants on the Experiences page.
- Team email, social handle and room in the footer.
- Confirm the corner rules on The Map with the Game Design team.
