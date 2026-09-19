# ComponentCorner — Roast & Ritual

A React + Vite e-commerce storefront built as part of the ComponentCorner assignment series. This store is themed around specialty coffee, showcasing four reusable, prop-driven components styled with individual CSS files.

## Live Preview

Run locally with:

```bash
npm install
npm run dev
```

## Project Structure

```
src/
  assets/
  components/
    Header.jsx / Header.css
    ProductCard.jsx / ProductCard.css
    Hero.jsx / Hero.css
    Footer.jsx / Footer.css
  App.jsx
  App.css
  index.css
  main.jsx
```

## Components

- **Header** — store name and navigation, driven by a `storeName` prop.
- **Hero** — banner section with `title`, `subtitle`, `ctaText`, and `imageUrl` props.
- **ProductCard** — reusable product tile accepting `name`, `price`, `image`, and `description` props. Rendered three times in `App.jsx` with different product data to demonstrate reusability.
- **Footer** — store contact info and social links, driven by `storeName`, `email`, `phone`, and `address` props.

## Product Data

Three sample products (Ethiopian Yirgacheffe, Colombian Supremo, Sumatra Dark Roast) are hardcoded in `App.jsx` as an array and mapped into `ProductCard` components. Images are placeholder images from [placehold.co](https://placehold.co).

## AI Use Disclosure

Per the assignment's AI-use guidance for CSS styling: the CSS in `Header.css`, `Hero.css`, `ProductCard.css`, `Footer.css`, and `App.css` was generated with the assistance of Claude (Anthropic), given the component structure and prop names as context. The component logic and JSX structure follow the patterns taught in the course resources on React Components and Props/Data Flow.

## Next Steps

- Replace placeholder product images with real photography
- Add cart state management (planned for a future assignment in this series)
- Improve mobile responsiveness beyond the current breakpoints
