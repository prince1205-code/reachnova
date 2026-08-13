# ReachNova Frontend - Project Structure Documentation

## Overview
This is a production-level React + Vite + Tailwind CSS application with a professional, scalable folder structure.

## Project Structure

```
src/
├── assets/                 # Static assets (images, fonts, etc.)
│
├── components/             # Reusable React components
│   ├── common/            # Shared components (Button, Modal, Alert, etc.)
│   ├── layout/            # Layout components (Header, Footer, Sidebar, etc.)
│   └── ui/                # UI building blocks (Card, Badge, Spinner, etc.)
│
├── pages/                  # Page components (one per route)
│   ├── Home/
│   │   └── index.jsx      # Home page
│   ├── Login/
│   │   └── index.jsx      # Login page
│   ├── Register/
│   │   └── index.jsx      # Registration page
│   ├── Campaigns/
│   │   └── index.jsx      # Campaigns list page
│   ├── CampaignDetails/
│   │   └── index.jsx      # Campaign detail page
│   ├── Dashboard/
│   │   └── index.jsx      # Dashboard page
│   ├── Profile/
│   │   └── index.jsx      # User profile page
│   └── NotFound/
│       └── index.jsx      # 404 Not Found page
│
├── routes/
│   └── AppRoutes.jsx      # Centralized routing configuration
│
├── services/              # API integration & backend services
│   └── api.js            # API calls and fetch functions
│
├── hooks/                 # Custom React hooks
│   └── index.js          # useFetch, useAuth, etc.
│
├── context/               # React Context for global state
│   └── index.js          # AuthContext, ThemeContext, etc.
│
├── utils/                 # Helper functions & utilities
│   └── helpers.js        # formatDate, validateEmail, etc.
│
├── styles/                # Global styles & CSS variables
│   └── variables.css     # CSS variables and global styles
│
├── App.jsx               # Main App component
├── main.jsx              # Application entry point
└── index.css             # Global styles
```

## Available Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Landing page |
| `/login` | Login | User login |
| `/register` | Register | User registration |
| `/campaigns` | Campaigns | List all campaigns |
| `/campaign/:id` | CampaignDetails | View campaign details |
| `/dashboard` | Dashboard | User dashboard |
| `/profile` | Profile | User profile |
| `*` | NotFound | 404 page |

## Technology Stack

- **React 19.2.7** - UI library
- **Vite 8.1.1** - Build tool
- **Tailwind CSS 3.x** - Utility-first CSS framework
- **React Router DOM** - Client-side routing

## Getting Started

### Installation

```bash
cd /Users/princekumar/Documents/reachNova/frontend
npm install
```

### Development

```bash
npm run dev
```

The application will start at `http://localhost:5173/`

### Building for Production

```bash
npm run build
```

## Folder Usage Guide

### `/pages`
Each page gets its own folder with an `index.jsx` file. Pages are full-screen components that represent a route.

```jsx
// Example page structure
const HomePage = () => {
  return (
    <div>
      {/* Page content */}
    </div>
  );
};
export default HomePage;
```

### `/components`
Reusable components shared across multiple pages.

- **`common/`** - Generic components like buttons, modals, alerts
- **`layout/`** - Structural components like navigation, headers, footers
- **`ui/`** - Small UI elements like badges, cards, spinners

### `/services`
API integration and data fetching logic.

```javascript
// api.js example
export const fetchCampaigns = async () => {
  const response = await fetch('/api/campaigns');
  return response.json();
};
```

### `/hooks`
Custom React hooks for reusable logic.

```javascript
// Example custom hook
export const useFetch = (url) => {
  const [data, setData] = React.useState(null);
  // hook logic
  return { data, loading, error };
};
```

### `/context`
Global state management using React Context API.

```javascript
// Example context
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  // provider logic
};
```

### `/utils`
Pure utility functions and helper functions.

```javascript
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};
```

### `/styles`
Global CSS variables and additional styles.

## Best Practices

1. **Component Organization**: Keep each page in its own folder for better organization
2. **Reusability**: Move common logic to custom hooks in `/hooks`
3. **API Calls**: Centralize all API calls in `/services`
4. **Global State**: Use Context API for authentication and app-wide state
5. **Type Safety**: Consider migrating to TypeScript as the project grows
6. **Code Splitting**: Vite automatically code-splits at route boundaries
7. **Naming Conventions**: Use PascalCase for components, camelCase for functions

## File Naming Conventions

- **Components**: `PascalCase` (e.g., `HomePage.jsx`)
- **Functions**: `camelCase` (e.g., `formatDate.js`)
- **Files**: Match the primary export name
- **Folders**: PascalCase for components, camelCase for utilities

## Performance Tips

1. Use React.lazy() and Suspense for code splitting
2. Memoize expensive computations with useMemo
3. Use useCallback for event handlers
4. Lazy load images with <img loading="lazy" />
5. Optimize bundle size by tree-shaking unused code

## Next Steps

1. Set up environment variables in `.env`
2. Configure API endpoints in `/services`
3. Create custom hooks for common patterns
4. Build layout components (Header, Footer, Sidebar)
5. Add authentication logic with Context API
6. Create reusable UI components

---

**Last Updated**: 2026-07-28
**Project**: ReachNova
