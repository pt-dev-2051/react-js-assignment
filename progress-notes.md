# React Assignment — Progress Notes
> Personal reference doc. Not to be committed to the repository.

---

## Project Overview
Building a React.js web app with a Login page and a Dashboard using the JSONPlaceholder API.

- **Repo:** `/Users/prashanttripathi/LOKRA/react-js-assignment`
- **Live API:** `https://jsonplaceholder.typicode.com`

---

## Tech Stack Choices

| Category | Tool | Why |
|---|---|---|
| Framework | React 19 (React 18+ required) | Latest stable, backward compatible |
| Language | TypeScript | Type safety, required by assignment |
| State Management | Redux Toolkit | Powerful async state with createAsyncThunk |
| Routing | React Router v6 | Required, industry standard |
| HTTP | Axios | Required, cleaner API than fetch |
| Styling | CSS Modules | Scoped styles per component, zero config with Vite |
| Forms | React Hook Form + Zod | Schema-first validation, required by assignment |
| Testing | Jest + React Testing Library | Required by assignment |
| Build Tool | Vite | Required, fast dev server, native TS support |

---

## CSS Strategy
- **Component styles:** Each component has its own `.module.css` file (scoped, no collisions)
- **Global styles:** `src/index.css` — resets, body, font
- **CSS Variables:** `src/styles/variables.css` — colors, spacing, border radius, shadows (imported in index.css, reusable via `var(--name)` in all module files)
- **Shared utilities:** `src/styles/global.module.css` — reusable layout classes (container, card, flex etc.)

---

## Folder Structure
```
src/
├── features/
│   ├── auth/            # Login form, authSlice, auth service
│   ├── posts/           # PostCard, PostDetailModal, postsSlice, posts service
│   └── users/           # UserCard, UserDetailPanel, usersSlice, users service
├── components/          # Shared reusable UI: Navbar, Spinner, Skeleton, Modal, Pagination
├── hooks/               # Custom hooks: usePosts, useUsers, usePostComments
├── store/               # Redux store configuration
├── services/            # Axios instance + all API functions
├── routes/              # ProtectedRoute, AppRouter
├── types/               # TypeScript interfaces: User, Post, Comment
├── styles/              # variables.css, global.module.css
└── utils/               # Helper functions: truncateText etc.
```

---

## Phase Progress

---

### ✅ Phase 1 — Project Scaffolding
**Status: Complete**

**What we did:**
1. Ran `npm create vite@latest . -- --template react-ts` to scaffold a Vite + React + TypeScript project
2. Ran `npm install --legacy-peer-deps` to install base dependencies
3. Installed app dependencies:
   - `react-router-dom` — routing
   - `axios` — HTTP client
   - `@reduxjs/toolkit` + `react-redux` — state management
   - `react-hook-form` + `zod` + `@hookform/resolvers` — form handling & validation
4. Installed dev/test dependencies:
   - `jest`, `ts-jest` — test runner
   - `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` — component testing
   - `@types/jest`, `jest-environment-jsdom` — Jest TypeScript + browser environment support
5. Verified `npm run dev` runs at `http://localhost:5173`

**Why `--legacy-peer-deps`?**
React 19 was released Dec 2024. Some packages still declare `peerDependencies: { react: "^18.0.0" }` and haven't updated yet. `--legacy-peer-deps` tells npm to ignore these mismatches — safe to use since React 19 is mostly backward compatible.

**Key files created by Vite scaffold:**
- `package.json` — project config + dependencies
- `vite.config.ts` — Vite configuration
- `tsconfig.json` / `tsconfig.app.json` — TypeScript config
- `index.html` — app entry point (Vite uses this as root)
- `src/main.tsx` — React app mount point
- `src/App.tsx` — root component (will be cleaned up)

---

### ✅ Phase 2 — Types & Service Layer
**Status: Complete**

**What we did:**
- Defined TypeScript interfaces for `User`, `Post`, `Comment` in `src/types/index.ts`
  - `User` includes nested `address` (with `geo`) and `company` objects
  - `Post`: `id`, `userId`, `title`, `body`
  - `Comment`: `id`, `postId`, `name`, `email`, `body`
- Created `src/services/apiClient.ts` — Axios instance with `baseURL: https://jsonplaceholder.typicode.com`
- Created `src/services/userService.ts` — exports `getUsers(): Promise<User[]>`
- Created `src/services/postService.ts` — exports:
  - `getPosts()` → `GET /posts`
  - `getPostByUser(userId)` → `GET /posts?userId={id}`
  - `getPostComments(postId)` → `GET /posts/{id}/comments`

---

### ✅ Phase 3 — Auth Feature
**Status: Complete**

**What we did:**
- Created `src/store/index.ts` — Redux store with `authReducer` registered, exported `RootState` and `AppDispatch` types
- Created `src/features/auth/authSlice.ts`:
  - `AuthState`: `user: User | null`, `status`, `error`
  - `initialState` loads from `localStorage` so user stays logged in on refresh
  - `loginAsync` thunk: fetches `/users`, matches email case-insensitively, throws error if not found
  - `logout` reducer: clears state + `localStorage.removeItem('user')`
  - `extraReducers`: handles `pending/fulfilled/rejected` states
- Created `src/features/auth/LoginForm.tsx`:
  - Zod schema: email (required, valid format), password (min 6 chars)
  - React Hook Form with `zodResolver`
  - Dispatches `loginAsync` on submit, navigates to `/dashboard` on success
  - Shows field-level validation errors + global auth error
  - Button shows "Logging in..." while loading
- Created `src/routes/ProtectedRoutes.tsx`:
  - Reads `user` from Redux auth state
  - Redirects to `/login` if not authenticated
  - Renders `children` if authenticated

---

### ✅ Phase 4 — Routing
**Status: Complete**

**What we did:**
- Created `src/routes/AppRouter.tsx` with React Router v6
  - `/login` → `LoginForm`
  - `/dashboard` → `ProtectedRoutes` wrapping `DashboardPage`
  - `*` catch-all → redirects to `/login`
- Updated `src/main.tsx` — wrapped app with Redux `Provider` + `AppRouter`
- Removed Vite default `App.tsx` usage

---

### ✅ Phase 5 — Dashboard Navbar
**Status: Complete**

**What we did:**
- Created `src/components/Navbar.tsx`
  - Reads logged-in user `name` + `email` from Redux auth state
  - Logout button: dispatches `logout()`, clears localStorage, redirects to `/login`
- Created `src/features/auth/DashboardPage.tsx` — layout wrapper with Navbar + main content area

---

### ✅ Phase 6 — Posts Feed
**Status: Complete**

**What we did:**
- Created `src/features/posts/postsSlice.ts` — `fetchPosts` thunk, `items/status/error` state
- Registered `postsReducer` in store
- Created `src/hooks/usePosts.ts` — fetches posts + users, exposes `filteredPosts`, `getUserById`, `status`, `error`. Uses `useMemo` for filtering
- Created `src/features/posts/PostCard.tsx` — title, truncated body (100 chars) + Read more/less toggle, author name, `onClick` to open modal
- Created `src/features/posts/PostDetailModal.tsx` — full post, author details, comments fetched on open, overlay click closes modal
- Created `src/features/posts/PostsFeed.tsx` — search input, 10 posts/page pagination, renders PostCards, opens PostDetailModal on card click
- Added `PostsFeed` to `DashboardPage`
- Added overlay styles to `PostDetailModal.module.css` to make modal visible

---

### ✅ Phase 7 — User Directory
**Status: Complete**

**What we did:**
- Created `src/features/users/usersSlice.ts` — `fetchUsers` thunk, `items/status/error` state, registered in store
- Created `src/hooks/useUsers.ts` — fetches users via Redux, `status === 'idle'` check prevents re-fetching
- Created `src/features/users/UserCard.tsx` — name, username, email, phone, company; wrapped with `React.memo`
- Created `src/features/users/UserDetailPanel.tsx` — full user profile + posts by user from `/posts?userId={id}`, overlay close pattern
- Created `src/features/users/UserDirectory.tsx` — responsive card grid, opens `UserDetailPanel` on click
- Wired `UserDirectory` into `DashboardPage`

---

### ✅ Phase 8 — UX Polish & Error Handling
**Status: Complete**

**What we did:**
- Created `src/components/ErrorBoundary.tsx` — class component, catches render errors, shows "Try again" fallback
- Wrapped app in `main.tsx` with `<ErrorBoundary>` outside `<Provider>`
- Fixed `verbatimModuleSyntax` TS error — used `import { Component, type ReactNode }` syntax
- Created `src/styles/variables.css` — CSS custom properties: `--primary`, `--danger`, `--bg`, `--surface`, `--text`, `--text-muted`, `--border`, `--radius`, `--shadow`, `--spacing`
- Cleaned up `src/index.css` — global resets, body font, imported variables
- Deleted `src/App.tsx` + `src/App.css` — Vite defaults were conflicting with custom styles
- Added styled CSS to all module files:
  - `Navbar.module.css` — purple navbar, white text, styled logout button
  - `LoginForm.module.css` — centered card form, styled inputs, primary button
  - `PostCard.module.css` — white card, hover lift, pill-shaped "Read more" button, author style
  - `PostsFeed.module.css` — grid layout, styled search input, styled Prev/Next pagination buttons
  - `PostDetailModal.module.css` — overlay, scrollable modal, red close button, comment cards
  - `UserCard.module.css` — white card with hover lift
  - `UserDetailPanel.module.css` — overlay, scrollable panel, red close button, post cards with left border
  - `UserDirectory.module.css` — responsive grid
  - `DashboardPage.module.css` — max-width container, section headings with primary underline
- Added `React.memo` to `PostCard` and `UserCard` to prevent unnecessary re-renders

---

### 🔲 Phase 8 — UX Polish & Error Handling
**Status: Pending**

**What we will do:**
- Skeleton loaders / spinners for loading states
- Global error boundary with fallback UI
- Full responsiveness (mobile → tablet → desktop)
- `React.memo`, `useMemo`, `useCallback` for performance

---

### ✅ Phase 9 — Testing
**Status: Complete**

**What we did:**
- Installed `identity-obj-proxy`, `@testing-library/dom`, `@types/node`, `ts-node`
- Created `jest.config.ts` — ts-jest preset, jsdom env, identity-obj-proxy for CSS, collectCoverageFrom set
- Created `tsconfig.jest.json` — separate TS config for Jest (CommonJS + node moduleResolution)
- Created `src/setupTests.ts` — TextEncoder/TextDecoder polyfill + jest-dom import
- Created `src/declarations.d.ts` — CSS module type declarations for TypeScript

**Test files created (all passing):**
| Test File | Tests |
|---|---|
| `src/features/auth/LoginForm.test.tsx` | Renders fields, validates, errors on bad creds |
| `src/features/auth/authSlice.test.ts` | pending/fulfilled/rejected cases, logout |
| `src/routes/ProtectedRoutes.test.tsx` | Redirects unauthenticated users |
| `src/features/posts/PostCard.test.tsx` | Renders title, body, author name |
| `src/features/posts/PostDetailModal.test.tsx` | Fetches and displays comments |
| `src/features/users/UserCard.test.tsx` | Renders all user details |
| `src/hooks/usePosts.test.ts` | Loading/success/error states |

**Results:**
- ✅ 7 test suites, 25 tests passing
- ✅ **77.77% statement coverage** (target was ≥70%)

---

### 🔲 Phase 10 — Deploy & Wrap-up
**Status: Pending**

**What we will do:**
- Deploy to Vercel or Netlify
- Update project README with: setup instructions, assumptions, live URL, screenshots

---

## Key Concepts Reference

### What is Vite?
A modern build tool and dev server. Replaces deprecated Create React App. Instant startup, native TypeScript support, hot module replacement. Required by this assignment.

### What are CSS Modules?
`.module.css` files where class names are scoped to the component that imports them. Prevents style collisions. Works natively with Vite.

### What is Redux Toolkit?
Official Redux library that reduces boilerplate. Key APIs used:
- `createSlice` — defines state + reducers in one place
- `createAsyncThunk` — handles async actions (API calls) with loading/success/error states
- `configureStore` — sets up the Redux store

### What is `--legacy-peer-deps`?
An npm flag that ignores peer dependency version mismatches during install. Used here because React 19 is new and some packages haven't updated their peer dep declarations yet.

### What is React Hook Form + Zod?
- **React Hook Form:** Performant form library. Reduces re-renders. Works with `register`, `handleSubmit`, `formState`
- **Zod:** Schema validation library. Define validation rules as a schema object. Integrates with RHF via `@hookform/resolvers/zod`

### What is a Protected Route?
A wrapper component that checks if the user is authenticated. If not, redirects to `/login`. Prevents unauthenticated access to `/dashboard`.

---

*Last updated: Phase 9 complete — 7 test suites, 25 tests, 77.77% coverage. Phase 10 (Deploy) remaining.*
