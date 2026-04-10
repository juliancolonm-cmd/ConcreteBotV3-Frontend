# ConcreteBot — Frontend

Premium dark SaaS UI for the ConcreteBot construction intelligence platform (Vite, React, TypeScript, Tailwind, shadcn/ui, Firebase Auth, TanStack Query).

## Prerequisites

- Node.js LTS and npm

## Setup

1. Copy environment variables:

   ```bash
   copy .env.example .env
   ```

   On macOS/Linux: `cp .env.example .env`

2. Fill in **Firebase** keys from your Firebase project (Authentication → project settings). Set **VITE_API_BASE_URL** when your NestJS API is running (optional for first-run UI; dashboard uses mock stats if unset).

3. Install and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`). You’ll see the **public landing page** at `/`; use **Sign in** to open `/login`, then the app at `/dashboard` and other routes after authentication.

## Scripts

| Command         | Description        |
|----------------|--------------------|
| `npm run dev`  | Vite dev server    |
| `npm run build`| Typecheck + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint             |

## Stack

React 19, React Router 7, Tailwind CSS 3, Radix UI primitives (shadcn-style components), Framer Motion, TanStack Query, Zustand, React Hook Form + Zod, Firebase client SDK, Recharts.
