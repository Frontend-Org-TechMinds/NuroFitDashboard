---
name: frontend-advanced
description: Applies advanced front-end practices for styling, design thinking, and API integration. Use when building or refactoring React/TypeScript UIs, styling with Tailwind/CSS, designing components, integrating REST APIs, handling loading/error states, or when the user asks for front-end best practices, design systems, or API patterns.
---

# Front-End Advanced: Style, Thinking & API Integration

Use this skill when implementing or reviewing UI, styling, state, and API integration in React/TypeScript apps (e.g. Vite + Tailwind + Shadcn).

---

## 1. Styling & Design System

### Design tokens and consistency
- Prefer semantic tokens over raw values: `bg-background`, `text-bodytext`, `border-border` (or project equivalents).
- Support dark mode: every surface and text must have a `dark:` variant (e.g. `bg-white dark:bg-darkgray`, `text-bodytext dark:text-white`).
- Spacing: use the project grid when defined (e.g. `grid grid-cols-12 gap-7`). Otherwise use Tailwind scale (`gap-4`, `p-6`) consistently.

### Components and layout
- Use existing UI primitives (Shadcn/Radix) before custom ones. Compose with Tailwind; avoid one-off inline styles.
- Icons: use the project icon set (e.g. `@iconify/react` with `solar:*` or specified set). Keep size and color consistent with text/buttons.
- Avoid hard-coded colors and magic numbers. If the project has a design system or Tailwind theme, use those variables.

### Accessibility
- Interactive elements must be keyboard-focusable and have visible focus (e.g. `focus-visible:ring-2`).
- Use semantic HTML and ARIA where needed (buttons vs links, `aria-label`, `aria-expanded` for dropdowns).
- Sufficient contrast for text and controls; respect `prefers-reduced-motion` if the project supports it.

---

## 2. Front-End Thinking & Architecture

### Component design
- Single responsibility: one main job per component. Split large components into presentational + container or by feature.
- Props: prefer explicit, typed props; avoid prop drilling beyond 2 levels—use context or composition.
- Keep components pure where possible; side effects (fetch, subscribe) in hooks or context.

### State
- Local UI state: `useState` / `useReducer` in the component or a small scope.
- Server state: use a data layer (SWR, React Query, or project pattern). Do not duplicate server state in multiple places; derive from one source.
- Form state: use React Hook Form (or project standard) with a schema (e.g. Zod) for validation.

### Performance
- Lazy-load routes and heavy components with `React.lazy` + `Suspense`.
- Avoid unnecessary re-renders: memoize callbacks and heavy children when needed; keep context values stable (e.g. `useMemo` for context value).
- Lists: virtualize long lists (e.g. TanStack Virtual) when there are hundreds of rows.

### UX patterns
- Loading: show skeletons or spinners where data is fetched; avoid layout shift.
- Errors: show inline or toast messages; offer retry where appropriate. Never leave the user with a blank screen and no feedback.
- Empty states: explicit empty state UI, not just “no data”. Optional primary action (e.g. “Add first item”).

---

## 3. API Integration (Advanced)

### Data fetching and caching
- Use the project’s fetcher and base URL (e.g. `import.meta.env.VITE_API_URL`). Prefer shared `getFetcher`, `postFetcher`, `putFetcher`, `deleteFetcher` (or domain fetchers).
- Use SWR (or project choice) for GET: same key = same request/cache. Set `revalidateOnFocus`, `dedupingInterval`, and error retry as needed.
- For mutations (POST/PUT/DELETE): after success, invalidate or update the related SWR cache (e.g. `mutate(key)` or `mutate(key, newData, false)`) so the UI stays in sync.

### Context as data layer
- Expose: `items`, `loading`, `error`, and actions: `addX`, `updateX`, `deleteX`, `refetch`.
- Keep context focused on one domain (e.g. Patients, Invoices). Use `useSWR` inside the provider; pass stable values and handlers to consumers.
- Avoid putting volatile objects in context without memoization; otherwise all consumers re-render.

### Types and contracts
- Define request/response and entity types (e.g. in `src/types/<domain>/<entity>.ts`). Use them in fetchers, context, and components.
- Validate at the boundary: optional runtime checks (e.g. Zod) for API responses in development or for critical paths.

### Error and loading handling
- Map HTTP status and network errors to user-facing messages. Use i18n for all user-visible strings (e.g. `t('errors.network')`).
- Loading: derive a single `loading` (or `isValidating`) from the data hook; show one loading state per view/section to avoid flicker.
- Optimistic updates: when the project uses them, revert on mutation failure and show an error (e.g. toast).

### Security and robustness
- Never put secrets in front-end code; use env vars (e.g. `VITE_*`) for public config only.
- Sanitize or escape user-generated content before rendering (avoid `dangerouslySetInnerHTML` unless necessary and sanitized).
- Prefer CSRF and auth as per project (e.g. tokens in headers, httpOnly cookies).

---

## 4. Checklist Before Shipping UI/API Work

- [ ] All user-facing text is i18n (no hard-coded strings).
- [ ] Dark mode and focus states work; contrast and semantics are correct.
- [ ] Loading and error states are handled; empty state has a clear message/action.
- [ ] API calls use project fetchers and base URL; types match backend contract.
- [ ] Cache invalidation or refetch after mutations so list/detail views stay correct.
- [ ] Forms use project stack (e.g. React Hook Form + Zod) with translated validation messages.
- [ ] No secrets in source; no raw `innerHTML` without sanitization.

---

## Additional Resources

- For detailed API patterns, fetcher examples, and SWR/context recipes, see [reference.md](reference.md).
