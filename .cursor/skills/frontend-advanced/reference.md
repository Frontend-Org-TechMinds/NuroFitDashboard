# Front-End Advanced – Reference

Detailed patterns for API integration, styling, and state. Use when the main SKILL.md instructions need concrete examples.

---

## API: Fetchers and base URL

```ts
const BASE = import.meta.env.VITE_API_URL;

export const getFetcher = (url: string) => fetch(`${BASE}${url}`).then((r) => (r.ok ? r.json() : Promise.reject(r)));
export const postFetcher = (url: string, body: unknown) =>
  fetch(`${BASE}${url}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => (r.ok ? r.json() : Promise.reject(r)));
// putFetcher, deleteFetcher similarly
```

Use these (or project equivalents) for all API calls. Never hard-code the domain.

---

## API: SWR + Context pattern

```ts
// Context exposes items, loading, error, and mutations
const key = '/api/patients';

export function PatientsProvider({ children }: { children: React.ReactNode }) {
  const { data, error, isLoading, mutate } = useSWR(key, getFetcher);

  const addPatient = useCallback(async (payload: PatientCreate) => {
    const created = await postFetcher('/api/patients', payload);
    await mutate((prev) => (prev ? [...prev, created] : [created]), false);
  }, [mutate]);

  const updatePatient = useCallback(async (id: string, payload: PatientUpdate) => {
    await putFetcher(`/api/patients/${id}`, payload);
    await mutate(); // revalidate
  }, [mutate]);

  const value = useMemo(
    () => ({ items: data ?? [], loading: isLoading, error, addPatient, updatePatient, refetch: () => mutate() }),
    [data, isLoading, error, addPatient, updatePatient, mutate]
  );

  return <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>;
}
```

Keys should be stable and unique per resource. Invalidate or update after mutations so lists and details stay in sync.

---

## API: Error and loading in the UI

- Use one loading flag per view (e.g. from context or `useSWR`’s `isValidating`/`isLoading`). Show a skeleton or spinner for the whole section to avoid layout shift.
- Map `error` to a user message via i18n: e.g. `t('errors.loadFailed')` and a retry button that calls `refetch()` or `mutate()`.

---

## Styling: Dark mode and tokens

- Every background and text used in the main layout should have a dark variant: `bg-white dark:bg-darkgray`, `text-bodytext dark:text-white`.
- Use border and muted text tokens: `border-border`, `text-muted-foreground`, so theme changes stay consistent.

---

## Forms: React Hook Form + Zod

- Schema with `z.object({ ... })` and i18n error messages: `t('patients:form.fullName.required')`.
- Use project `Form`, `FormField`, `FormItem`, `FormControl`, `FormMessage`.
- Numbers: `value={field.value ?? ''}`, `onChange={(e) => field.onChange(+e.target.value)}`.
- Dates: Popover + Calendar; format with date-fns and the same locale as i18n.

---

## Tables: TanStack Table

- Use `getCoreRowModel`, `getFilteredRowModel`, `getSortedRowModel`, `getPaginationRowModel` for sort, filter, pagination.
- Keep columns defined in one place with typed `accessorKey` or `accessorFn`; use header components for sort/filter UI.
- Delete: use a shared `useConfirmDelete` or `ConfirmDelete`; never `window.confirm`.

---

## i18n

- Keys: domain-prefixed (e.g. `patients:list.title`, `patients:form.fullName.label`, `common:actions.add`).
- All UI strings in EN and AR files; use `useTranslation()` and `t('key')` only. No hard-coded button or label text.
