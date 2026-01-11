# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh


# *npm create vite@latest* to create project with vite library

# *npm install* *npm run dev*

# *RULE* Vite handles both `.js` and `.jsx` files. JSX syntax simply needs a transform (this template uses `@vitejs/plugin-react` with Babel). Using `.jsx` for files that contain JSX is a convention, not a Vite restriction.

# *RULE* a component name must be *Capitalized*. That is how JSX tells `<Card />` (your component) apart from `<div>` (an HTML tag). Ordinary functions and variables stay lowercase.

# *RULE FOR JSX* a component returns a single root element, so wrap siblings in `<>...</>` — a fragment — instead of adding an extra `<div>`.

# *CONVENTION* use `.jsx` when the file returns JSX and `.js` for plain JavaScript. A `.js` file may still contain JSX if your tooling is configured to compile it.
