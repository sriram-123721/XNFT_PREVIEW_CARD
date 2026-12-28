# NFT Preview Card Component

A responsive static NFT preview card for **Equilibrium #3429**, created with plain HTML and CSS for the Crio task. There is no React, JavaScript application code, or runtime component framework. Vite is used only to serve the static page locally and create a production build.

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

The page is served at [http://localhost:8081](http://localhost:8081), matching the supplied Cypress test URL. The Vite command uses a strict port so the server reports an error instead of silently switching ports if `8081` is occupied.

Create a production build with:

```bash
npm run build
```

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Complete semantic page markup, exact card copy, inline decorative icons, and Crio/GitHub footer links. |
| `style.css` | Global page styling, card layout, typography, responsive sizing, and hover/reduced-motion effects. |
| `assets/equilibrium.svg` | Local illustration used as the card artwork. |
| `assets/creator-avatar.svg` | Local illustration used as the creator portrait. |
| `package.json` | Vite development and build commands; no application framework dependencies. |

## Implementation, approach, and logic

### HTML structure and required selectors

The page uses a `.page` wrapper to center the card and footer. A semantic `<main class="card">` contains the artwork and NFT information. The card's sections use the required BEM-style class names:

- `.card__images` contains the local artwork and decorative eye overlay.
- `.card__title` wraps the `h1` title.
- `.card__time` groups the ETH price and countdown, split into `.card__time-left` and `.card__time-right`.
- `.card__creator` contains the avatar and creator attribution.

The description has `id="info"`. The text is kept directly in the HTML so it renders without JavaScript and exactly matches the expected title, description, amount, and time remaining.

### Styling and interaction

The CSS centers a 350px maximum-width card on a deep navy background. The card has a blue surface, rounded edges, and a soft shadow. Its local square SVG artwork sits above the content. Hovering the artwork reveals a translucent cyan layer and eye icon; the illustration also scales slightly. No script is needed for this decorative interaction.

The Outfit typeface is loaded from Google Fonts and applied to the page. White is used for the title and creator name, muted blue for supporting information, and cyan for the ETH price and hover accents. Ethereum and clock indicators are inline SVG markup in the HTML.

The card uses a fluid maximum width and remains within narrow viewports. Semantic landmarks and a level-one heading provide document structure. The main image has descriptive alternative text; the purely decorative avatar has empty alternative text. CSS honors reduced-motion preferences.

### Footer links

The first footer anchor is the Crio link (`https://www.crio.do`) and the last is the GitHub profile (`https://www.github.com/sriram123721`). Both open in a new tab.

## Testing

Start the local server with `npm run dev`, then run the supplied Cypress tests against `http://localhost:8081`. The static markup includes the required selectors and exact copy, and the footer links and Outfit font are configured for the assertions.
