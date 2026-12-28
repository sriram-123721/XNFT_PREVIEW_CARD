# NFT Preview Card Component

A responsive NFT preview card for **Equilibrium #3429**, implemented with plain HTML and CSS. There is no JavaScript, framework, bundler, or package manager required.

## View the page

Open `index.html` in a browser.

To run the supplied Cypress tests at `http://localhost:8081`, start Python's built-in static file server from this project directory:

```bash
python -m http.server 8081
```

On Windows, if the Python launcher is installed, this command also works:

```powershell
py -m http.server 8081
```

Then visit [http://localhost:8081](http://localhost:8081). The server is only needed for local testing; it is not part of the project.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page markup, exact card copy, inline decorative icons, and Crio/GitHub footer links. |
| `style.css` | Global page styling, card layout, typography, responsive sizing, and hover/reduced-motion effects. |
| `assets/equilibrium.svg` | Local illustration used as the card artwork. |
| `assets/creator-avatar.svg` | Local illustration used as the creator portrait. |

## Implementation, approach, and logic

### HTML structure and required selectors

The `.page` wrapper centers the card and footer. A semantic `<main class="card">` contains the artwork and NFT information. The card's sections use the required class names:

- `.card__images` contains the local artwork and decorative eye overlay.
- `.card__title` wraps the `h1` title.
- `.card__time` groups the ETH price and countdown, split into `.card__time-left` and `.card__time-right`.
- `.card__creator` contains the avatar and creator attribution.

The description has `id="info"`. The exact title, description, amount, and time remaining are written directly in the HTML, so the content is available without scripts.

### Styling and interaction

The CSS centers a 350px maximum-width card on a deep navy background. The card has a blue surface, rounded edges, and a soft shadow. Local square SVG artwork sits above the content. Hovering over it reveals a translucent cyan layer and eye icon and slightly scales the artwork; CSS provides the effect without JavaScript.

Outfit is loaded from Google Fonts and used across the page. White is used for the title and creator name, muted blue for supporting information, and cyan for the ETH price and hover accents. Ethereum and clock indicators are inline SVG markup.

The card uses a fluid maximum width to fit narrow viewports. Semantic landmarks and a level-one heading provide document structure. The main image has descriptive alternative text; the decorative avatar has empty alternative text. CSS honors reduced-motion preferences.

### Footer links

The first footer anchor links to Crio (`https://www.crio.do`) and the last to the GitHub profile (`https://www.github.com/sriram123721`). Both open in a new tab.

## Test coverage

The markup and styles provide the selectors, exact content, links, and Outfit font required by the supplied Cypress assertions. Run the Python static server above before executing those tests.
