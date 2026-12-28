# XNFT Preview Card

A responsive NFT preview card for **Equilibrium #3429**, built with React and Vite. The page follows the Crio task content and keeps the card artwork and creator portrait local to the project.

## Run locally

```bash
npm install
npm run dev
```

Vite serves the app at [http://localhost:8081](http://localhost:8081), matching the Cypress test URL. To verify a production build, run `npm run build`; run `npm run lint` for ESLint.

## Implementation, approach, and logic

- **Component structure:** `App` renders the semantic main card, its image, title, description, pricing and time information, creator row, and attribution footer. Small inline SVG components draw the Ethereum and clock indicators without adding an icon dependency.
- **Testable content:** The card uses the exact title, description, ETH value, and remaining time expected by the supplied tests. The main card and its content use the requested class names and semantic elements.
- **Visual design:** A dark navy page frames a raised blue card. The content hierarchy uses the Outfit typeface, muted blue body copy, a cyan price accent, a divider, and a circular creator portrait. The artwork reveals a cyan-tinted eye overlay on hover.
- **Assets:** The geometric crystal artwork and creator avatar are local SVG illustrations, so the primary card visuals do not depend on third-party image hosts.
- **Responsive behavior and accessibility:** The card shrinks to fit narrow screens, artwork includes alternative text, decorative icons are hidden from assistive technology, and reduced-motion preferences are respected.
- **Footer links:** The first footer link points to Crio and the final link points to a GitHub profile; both open in a new tab with `rel="noreferrer"`.
