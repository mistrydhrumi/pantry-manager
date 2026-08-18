# Skills Demonstrated

This document highlights the technical skills and concepts applied in building the Personal Inventory & Pantry Manager.

## Frontend Development

- **React (Vite)** — component-based architecture, functional components, hooks-driven state
- **React Hooks** — `useState`, `useEffect`, `useMemo`, `useCallback` used appropriately for state, derived values, and memoized calculations
- **Custom Hooks** — built reusable hooks (`useItems`, `useDebounce`) to separate business logic from UI components
- **Context API** — global auth state management (`AuthContext`) without external state libraries
- **React Router DOM** — client-side routing with protected/private routes
- **Component Composition** — reusable, single-responsibility components (`ItemCard`, `ItemForm`, `StockSummary`, `SearchFilterBar`, `Header`, `Footer`)

## Forms & Validation

- **React Hook Form** — performant, uncontrolled form handling
- **Zod** — schema-based validation with typed error messages
- **@hookform/resolvers** — integrating Zod schemas directly into RHF validation flow
- Client-side validation patterns: required fields, min/max constraints, cross-field validation (password confirmation)

## Backend / Database (Supabase)

- **Supabase Auth** — email/password authentication, session management, `onAuthStateChange` listener
- **PostgreSQL** — relational schema design (`items` table with foreign key to `auth.users`)
- **Row Level Security (RLS)** — writing and applying RLS policies so users can only access their own data at the database level, not just the application layer
- **Supabase JS Client** — CRUD operations (`select`, `insert`, `update`, `delete`) with error handling

## UI / Styling

- **Tailwind CSS** — utility-first responsive styling
- **shadcn/ui** — accessible, composable component primitives (Dialog, Select, Card, Button, etc.)
- **Design System Thinking** — custom color tokens, typography pairing (display + body font), consistent spacing scale
- **Responsive Design** — mobile-first layouts using Tailwind breakpoints
- **Toast Notifications** — user feedback for async actions (success/error) via `sonner`

## State Management & Data Flow

- Lifting state up vs. local component state — deciding what belongs in Context vs. hooks vs. component state
- Optimistic-style local state updates after mutations (avoiding unnecessary refetches)
- Derived state computed with `useMemo` (search/filter results, stock summary counts) instead of storing redundant state

## Performance Considerations

- **Debouncing** — delaying search filtering until the user stops typing, reducing unnecessary re-renders
- **Memoization** — `useMemo` for expensive/derived calculations (filtered item list, stock stats) so they only recompute when dependencies change

## UX Engineering

- Loading states (skeleton loaders)
- Empty states (contextual messaging — "no items yet" vs. "no results for filter")
- Error states (surfaced clearly, non-blocking)
- Form-level and server-level error separation

## Tooling & Workflow

- **Vite** — fast dev server and build tooling
- **Environment Variables** — secure handling of API keys via `.env` (excluded from version control)
- **Git & GitHub** — version control, resolving push conflicts, structuring a public repo for review
- **Vercel Deployment** — configuring environment variables for production builds, understanding build-time vs. runtime env var behavior
- **Debugging CSS/Design Systems** — diagnosing and fixing invalid CSS custom property usage (missing `hsl()` wrapping) affecting an entire component library's theming

## Soft Skills Reflected in the Process

- Reading and interpreting task requirements precisely against implementation
- Iterative debugging (auth flow, deployment, styling) under time constraints
- Documenting decisions and trade-offs clearly (see README's "What's Not Included" section) instead of hiding gaps