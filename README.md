# Personal Inventory & Pantry Manager

A simple pantry inventory management app where users can sign up, log in, and manage their own grocery items — add, edit, update quantity, delete, search, and filter — with real-time stock summary tracking.

## Tech Stack

- **Frontend:** React (Vite) + JavaScript (JSX)
- **Styling:** Tailwind CSS + shadcn/ui
- **Forms & Validation:** React Hook Form + Zod
- **Backend / Auth / Database:** Supabase (PostgreSQL + Supabase Auth)
- **Routing:** React Router DOM
- **Toasts:** sonner
- **State Management:** React Context API + custom hooks (no Redux)

> Note: The task recommended TypeScript; due to time constraints this project was built in JavaScript (JSX) instead. All other core requirements are implemented.

## Features

- **Authentication**: Sign up, login, logout, and protected routes using Supabase Auth
- **Inventory CRUD**: Add, view, edit, update quantity (with +/- stepper), and delete pantry items
- **Item Details**: Name, category, quantity, expiration date
- **Search & Filter**: Debounced search by name, filter by category
- **Stock Summary**: Live total items / in-stock / out-of-stock counts, calculated with `useMemo` and updates automatically as quantities change
- **Validation**: All forms validated with React Hook Form + Zod schemas
- **Row Level Security**: Each user can only read/write their own items (enforced at the database level)
- **UX states**: Loading skeletons, empty states, error messages, toast notifications, fully responsive layout

## Project Approach

The app is split into three pages — `Login`, `Signup`, and `Dashboard` — with `Dashboard` wrapped in a `ProtectedRoute` component that redirects unauthenticated users to `/login`.

Authentication state is managed globally through `AuthContext`, which wraps the app and exposes `user`, `loading`, `signUp`, `signIn`, and `signOut`. It subscribes to Supabase's `onAuthStateChange` listener so the UI stays in sync with the session automatically (including on page refresh).

All inventory data access goes through a single custom hook, `useItems`, which wraps Supabase queries (`select`, `insert`, `update`, `delete`) and keeps local state in sync after each mutation — avoiding a full refetch on every action. Errors surface as toast notifications via `sonner`.

Search is debounced (350ms) through a small reusable `useDebounce` hook to avoid filtering on every keystroke. The filtered list and the stock summary counts are both derived with `useMemo` so they recompute only when `items`, `search`, or `category` actually change.

Forms (`ItemForm` for add/edit, and the auth forms) are all built with `react-hook-form` + a `zodResolver`, keeping validation schemas centralized in `lib/validations.js`.

## Database Schema & RLS

```sql
create table items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  name text not null,
  category text not null,
  quantity int not null default 0,
  expiration_date date,
  created_at timestamptz default now()
);

alter table items enable row level security;

create policy "Users can CRUD their own items"
  on items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
```

This single policy ensures every read/write is scoped to `auth.uid() = user_id`, so one user's items are never visible or editable by another — enforced by Postgres itself, not just the app layer.

## Project Structure

```
src/
  components/
    ui/                  # shadcn primitives (button, input, card, dialog, etc.)
    ItemForm.jsx          # add/edit item form (RHF + Zod)
    ItemCard.jsx           # single item display with qty stepper, edit, delete
    StockSummary.jsx        # total / in-stock / out-of-stock cards (useMemo)
    SearchFilterBar.jsx      # search input + category select
    ProtectedRoute.jsx        # auth guard for private routes
  context/
    AuthContext.jsx            # global auth state + signUp/signIn/signOut
  hooks/
    useItems.js                # CRUD operations against Supabase
    useDebounce.js              # debounce helper for search
  lib/
    supabase.js                  # Supabase client init
    validations.js                # Zod schemas (auth + item)
  pages/
    Login.jsx
    Signup.jsx
    Dashboard.jsx
  App.jsx                          # routes + providers
```

## Setup Instructions

1. **Clone the repo**
   ```bash
   git clone <your-repo-url>
   cd pantry-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a project at [supabase.com](https://supabase.com)
   - Run the SQL in [Database Schema & RLS](#database-schema--rls) above in the Supabase SQL Editor
   - Copy your Project URL and anon/public key from Project Settings → API

4. **Environment variables**

   Create a `.env` file in the project root:
   ```
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

5. **Run the dev server**
   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173`, sign up, confirm your email (if email confirmation is enabled in Supabase Auth settings), log in, and start managing your pantry.

## Key Logic Highlights

- **Auto-syncing stock summary**: `StockSummary` recalculates `total`, `inStock`, and `outOfStock` via `useMemo(() => {...}, [items])`, so any quantity change (including from the +/- stepper on a card) instantly reflects in the summary without extra API calls.
- **Quantity stepper**: Updating quantity is a single `updateItem(id, { quantity })` call rather than requiring a full edit form — faster UX for the most common action.
- **Debounced search**: `useDebounce` delays filtering by 350ms after the user stops typing, avoiding excessive re-renders on large lists.
- **Optimistic-ish local state**: After add/update/delete, `useItems` updates local state directly from the Supabase response instead of refetching the whole list, keeping the UI fast.

## What's Not Included

- TypeScript (built in JavaScript/JSX due to time constraints)
- Dark mode (bonus item, not implemented)

## Live Demo

_(Optional — add your Vercel URL here if deployed)_