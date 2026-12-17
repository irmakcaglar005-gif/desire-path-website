# Desire Path VIP — website

The public website for **Desire Path**, a Vertically Integrated Project (VIP) research lab at NYU that uses tabletop role-playing games to help newcomers find belonging in New York.

Built from the team's high-fidelity Figma prototype. Plain HTML, CSS and JavaScript — no build step, no dependencies — so anyone on the Website team can edit it.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `game.html` | The Game — decks, traits, the turn loop, a sample turn |
| `people.html` | People — instructors, team leads, team filters |
| `map.html` | The Map — multiplayer board, corners, life zones, compass |
| `theory.html` | Theory — framework, bleed & proxies, Summer 2026 research, measures |
| `experiences.html` | Experiences & Awards — timeline, recognition, quotes |

Every page ends with the contact form and shares the same nav and footer.

## Responsive

Designed for three sizes, matching the Figma frames:

- **Mobile** (< 640px): compact nav with a menu button; content in one column; people in two columns.
- **iPad** (640–1023px): compact nav + "Contact us"; two-column grids; side-sheet menu.
- **Laptop** (≥ 1024px): full nav; three- and four-column grids.

## The walking figure

The orange "desire path" is drawn behind each page by `assets/js/main.js`, and the little walker follows it as you scroll:

- the path is regenerated to fit the page whenever the window size or content height changes;
- the walker stays on screen (about a quarter of the way down at the top of the page, three quarters by the bottom), walks forward when you scroll down and turns around when you scroll back up;
- legs and arms swing only while he's moving, and the walked part of the trail turns solid orange;
- with "Reduce motion" turned on in the operating system, he still follows the scroll but without the walk animation.

## Preview locally

Open `index.html` in a browser, or run a tiny server from this folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish with GitHub Pages

1. On GitHub, open the repository → **Settings → Pages**.
2. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, and save.
3. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Connect the Google Form

The contact form validates input and shows a "Thanks — we got it" confirmation. To send responses to the team's Google Form, edit the `DP_CONFIG` block at the top of `assets/js/main.js`:

```js
const DP_CONFIG = {
  googleFormUrl: "https://forms.gle/your-form",            // shows a "Prefer Google Forms?" link
  googleFormAction: "https://docs.google.com/forms/d/e/FORM_ID/formResponse",
  entries: { name: "entry.111", email: "entry.222", interest: "entry.333", message: "entry.444" }
};
```

To find the entry IDs: open the Google Form → ⋮ → **Get pre-filled link**, fill each answer, click **Get link**, and copy the `entry.NNNN` names from the link. The "interest" question should be multiple choice with the options *Play-testing*, *Joining the VIP*, *Research collaboration* and *Other*.

## Still to add

- Real photos for team members (cards currently show initials), session photos and card-deck photos (grey placeholders).
- Awards, presentations and grants on the Experiences page (placeholder cards).
- Team email, social handle and room in the footer.
- Confirm the corner rules on The Map with the Game Design team.

## Edit content

All text lives directly in the HTML files. Colors, fonts and spacing are CSS variables at the top of `assets/css/styles.css`. Small orange text uses `--ember` and orange panels use `--orange-panel` so they pass WCAG AA contrast.
