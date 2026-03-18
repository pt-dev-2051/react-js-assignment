# React.js Senior Developer Assignment

## Important Notice — Academic Integrity

> **The use of AI tools (including but not limited to GitHub Copilot, ChatGPT, Claude, Gemini, Cursor, Tabnine, or any other AI-assisted coding tool) is strictly prohibited for this assignment.**
>
> All submitted code must be entirely your own work, written independently without AI assistance.
>
> **Any submission found to contain AI-generated code will be immediately disqualified**, regardless of how complete or functional it appears. We actively screen submissions for AI-generated patterns and plagiarism. By submitting, you confirm that the work is solely your own.

---

## Overview

Build a **React.js web application** with a Login page and a Dashboard using the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API. This assignment evaluates your ability to architect scalable React applications, manage state effectively, handle async data, and write clean, maintainable code.

---

## Tech Stack Requirements

| Category | Required |
|---|---|
| Framework | React 18+ (with hooks) |
| Language | TypeScript |
| State Management | Redux Toolkit or Zustand |
| Routing | React Router v6+ |
| HTTP Client | Axios or Fetch API |
| Styling | Tailwind CSS or Styled Components |
| Form Handling | React Hook Form + Yup/Zod |
| Testing | Jest + React Testing Library |
| Build Tool | Vite |

---

## Assignment Scope

### 1. Authentication — Login Page (`/login`)

#### Functional Requirements

- Build a **Login form** with the following fields:
  - `Email` (input, required, must be valid email format)
  - `Password` (input, required, minimum 6 characters)
- On successful login, redirect the user to `/dashboard`.
- On failed login, display an appropriate inline error message.
- Persist the authenticated session using `localStorage` or a state management store so the user remains logged in on page refresh.
- Implement a **protected route** — unauthenticated users accessing `/dashboard` must be redirected to `/login`.

#### Mock Authentication Logic

Since JSONPlaceholder does not provide a real auth endpoint, simulate authentication using the users endpoint:

```
GET https://jsonplaceholder.typicode.com/users
```

- Fetch the list of users on form submission.
- Match the entered email against the `email` field of any user in the response (case-insensitive).
- If a matching user is found, treat the login as **successful** regardless of the password value (mock scenario).
- If no matching email is found, display: `"Invalid credentials. Please try again."`
- Store the matched user object as the logged-in user in global state.

#### Validation Rules

| Field | Rules |
|---|---|
| Email | Required, valid email format |
| Password | Required, minimum 6 characters |

---

### 2. Dashboard (`/dashboard`)

The dashboard is accessible only to authenticated users and consists of three sections.

#### 2.1 Header / Navbar

- Display the **logged-in user's name** and **email**.
- Include a **Logout** button that:
  - Clears the auth state and localStorage.
  - Redirects the user to `/login`.

#### 2.2 Posts Feed

```
GET https://jsonplaceholder.typicode.com/posts
```

- Fetch and display all posts in a **paginated list** (10 posts per page).
- Each post card must show:
  - Post title
  - Post body (truncated to 100 characters with a "Read more" toggle)
  - Author name (resolve from the users list using `userId`)
- Add a **search/filter** input that filters posts by title in real time (client-side).
- Clicking a post card opens a **Post Detail Modal or Drawer** that shows:
  - Full post title and body
  - Author details (name, email, company name)
  - Comments for that post fetched from:
    ```
    GET https://jsonplaceholder.typicode.com/posts/{id}/comments
    ```
  - Each comment must display: commenter name, email, and comment body.

#### 2.3 User Directory

```
GET https://jsonplaceholder.typicode.com/users
```

- Display all users in a **responsive card grid**.
- Each user card must show: name, username, email, phone, and company name.
- Clicking a user card opens a **User Detail Panel** that shows:
  - Full user profile (address, website, company details)
  - A list of all posts by that user fetched from:
    ```
    GET https://jsonplaceholder.typicode.com/posts?userId={id}
    ```

---

## Technical Requirements

### Architecture & Code Quality

- Use a **feature-based folder structure**:
  ```
  src/
  ├── features/
  │   ├── auth/
  │   ├── posts/
  │   └── users/
  ├── components/        # Shared/reusable components
  ├── hooks/             # Custom hooks
  ├── store/             # Redux / Zustand store
  ├── services/          # API layer (Axios instances, API functions)
  ├── routes/            # Route definitions and guards
  ├── types/             # TypeScript interfaces and types
  └── utils/             # Helper functions
  ```
- All API interactions must go through a dedicated **service layer** — no direct fetch/axios calls inside components.
- Use **custom hooks** for data fetching and business logic (e.g., `usePosts`, `useUsers`).
- All components must be **typed with TypeScript** — avoid `any`.
- Use **React.memo**, `useMemo`, and `useCallback` where appropriate to prevent unnecessary re-renders.

### State Management

- Global state (auth, users, posts) must be managed via Redux Toolkit or Zustand.
- API loading states and errors must be reflected in global state (e.g., `status: 'idle' | 'loading' | 'succeeded' | 'failed'`).

### Error Handling

- Handle API errors gracefully — display user-friendly error messages.
- Handle network failures and loading states with appropriate UI feedback (spinners, skeletons).

### Responsiveness

- The application must be **fully responsive** across mobile, tablet, and desktop screen sizes.

---

## Testing Requirements

Write unit and integration tests using **Jest + React Testing Library**.

### Mandatory Test Coverage

| Component / Feature | Tests Required |
|---|---|
| `LoginForm` | Renders correctly, validates required fields, shows error on invalid credentials, redirects on success |
| `ProtectedRoute` | Redirects unauthenticated user to `/login` |
| `PostCard` | Renders post title, truncated body, and author name |
| `PostDetailModal` | Fetches and displays comments on open |
| `UserCard` | Renders user details correctly |
| `usePosts` (custom hook) | Returns correct loading/success/error states |

Minimum coverage threshold: **70%**

---

## Bonus (Optional but Encouraged)

- [ ] Implement **dark mode** toggle (persisted in localStorage).
- [ ] Add **sorting** for posts (by title A–Z / Z–A).
- [ ] Add **infinite scroll** as an alternative to pagination.
- [ ] Implement a **global error boundary** with a fallback UI.
- [ ] Add **skeleton loaders** instead of spinner indicators.
- [ ] Write **end-to-end tests** using Playwright or Cypress for the login flow.
- [ ] Containerize the app with a `Dockerfile`.

---

## Submission Instructions

1. Push your solution to a **public GitHub repository**.
2. Include a `README.md` update with:
   - Setup and run instructions
   - Any assumptions or design decisions made
   - Screenshot or short screen recording of the working app
3. Deploy the app on **Vercel**, **Netlify**, or any public host and provide the live URL.
4. Share the GitHub repository link and live URL via the submission form.

---

## Evaluation Criteria

| Criteria | Weight |
|---|---|
| Functionality (all features working correctly) | 30% |
| Code quality, architecture, and TypeScript usage | 25% |
| State management and data flow | 15% |
| UI/UX and responsiveness | 15% |
| Test coverage and quality | 15% |

---

## Getting Started

```bash
# Scaffold the project
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install

# Suggested dependencies
npm install react-router-dom axios @reduxjs/toolkit react-redux
npm install react-hook-form zod @hookform/resolvers
npm install tailwindcss @tailwindcss/vite
npm install -D jest @testing-library/react @testing-library/jest-dom
```

---

## JSONPlaceholder Endpoints Reference

| Endpoint | Description |
|---|---|
| `GET /users` | Fetch all users |
| `GET /posts` | Fetch all posts |
| `GET /posts?userId={id}` | Fetch posts by a specific user |
| `GET /posts/{id}/comments` | Fetch comments for a specific post |

Base URL: `https://jsonplaceholder.typicode.com`

---

**Time Estimate:** 4–6 hours  
**Deadline:** 7 days from receipt of this assignment
