# CLAUDE.md - AI Assistant Guidelines

## Project Overview

This is a **React + Vite** web application. It uses the standard Vite template with React 19 and provides a minimal setup with Hot Module Replacement (HMR) and ESLint rules.

## Tech Stack

- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Language**: JavaScript (JSX)
- **Linting**: ESLint 9 with React Hooks and React Refresh plugins
- **Package Manager**: npm

## Project Structure

```
word/
├── public/              # Static assets served as-is
│   └── vite.svg         # Vite logo
├── src/                 # Application source code
│   ├── assets/          # Bundled assets (images, fonts, etc.)
│   │   └── react.svg    # React logo
│   ├── App.jsx          # Main application component
│   ├── App.css          # App-specific styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
├── eslint.config.js     # ESLint configuration (flat config format)
├── package.json         # Dependencies and scripts
└── .gitignore           # Git ignore rules
```

## Development Commands

```bash
# Start development server with HMR
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

## Key Conventions

### Code Style

- **JSX files**: Use `.jsx` extension for React components
- **Component exports**: Use default exports for components
- **Styling**: CSS files per component (e.g., `App.css` for `App.jsx`)
- **Global styles**: Defined in `index.css`

### React Patterns

- Use functional components with hooks
- Wrap app in `<StrictMode>` for development checks
- Use `useState` for local component state

### ESLint Rules

- Based on ESLint recommended rules
- React Hooks rules enabled (enforces Rules of Hooks)
- React Refresh rules for HMR compatibility
- Unused variables starting with uppercase or underscore are allowed

### Build Output

- Production builds output to `dist/` directory
- SSR builds output to `dist-ssr/` directory
- Both directories are git-ignored

## File Editing Guidelines

When modifying this project:

1. **Components**: Add new components in `src/` with `.jsx` extension
2. **Styles**: Create corresponding `.css` files for component-specific styles
3. **Assets**: Place bundled assets in `src/assets/`, static assets in `public/`
4. **Entry point**: `main.jsx` renders the root component into `#root`

## Testing

No testing framework is currently configured. Consider adding:
- Vitest for unit testing (integrates well with Vite)
- React Testing Library for component testing

## Notes for AI Assistants

- This is a fresh Vite + React template with minimal customization
- The app currently displays a counter demo with Vite and React logos
- No routing, state management, or API integration is set up yet
- The project uses ES modules (`"type": "module"` in package.json)
