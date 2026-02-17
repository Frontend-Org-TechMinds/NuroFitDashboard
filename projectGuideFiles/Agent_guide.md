## NF Dashboard – Agent Implementation Guide

This file is the **single source of truth** for how the AI agent should build new features in the NF (NeuroFit) dashboard: **forms, tables, CRUD structure, API fetching, routing, and i18n (AR/EN)**.

Whenever you add or modify features, **follow these rules first**.

---

## 1. Scope & High‑Level Rules

- **One dashboard, many roles**
  - **Admin first**: full access; can manage **users, roles, permissions, rooms, etc.**
  - Other roles (Reception, Doctor, Schedule, HR & Accounts, Restaurant) are **restricted by permissions**.
- **Future multi‑branch ready**
  - Design all entities so we can later add `branchId` (patients, sessions, rooms, revenues, custody, treasury, employees, shifts, inventory, etc.).
- **Everything is permission‑based**
  - Every **screen** and **action** (view/add/edit/delete) must be checkable by role/permission.
- **Content source**
  - For business rules, fields, and behavior, **always align with** `PROJECT_CONTENT_GUIDE.md`.

---

## 2. Tech & Architecture (What to Use)

- **Core**
  - React + TypeScript + Vite
  - React Router v7 (main config in `src/routes/Router.tsx`)
  - React Context API for shared domain state (e.g. Patients, Invoices)
- **UI & Styling**
  - Tailwind CSS (page grid baseline: `grid grid-cols-12 gap-7`)
  - Shadcn UI + Radix UI components (buttons, inputs, dialogs, etc.)
  - Icons via `@iconify/react`
  - Dark mode via `dark:` classes (respect existing theme context)
- **Forms & Validation**
  - React Hook Form
  - Zod + `@hookform/resolvers/zod`
- **Tables**
  - TanStack React Table (`@tanstack/react-table`) for all advanced tables (sorting, filtering, pagination).
- **Data & APIs**
  - SWR for fetching and caching
  - Shared fetchers (`globalFetcher` or medical‑specific fetchers)
  - Context providers to share fetched data across views
- **Internationalization**
  - i18next (`src/utils/i18n.ts` + `src/utils/languages/*`)
  - **All user‑facing strings must be translatable in EN + AR. No hard‑coded UI text.**

---

## 3. Folder & CRUD Structure

### 3.1 Views & Components

- **Views (pages)**
  - Location: `src/views/apps/<domain>/<entity>/`
  - For each CRUD entity, create:
    - `List.tsx`  – list/table page with filters and actions
    - `Create.tsx` – create form page
    - `Edit.tsx`  – edit form page
  - Optional detail page:
    - `Details.tsx` or `Show.tsx`

- **Example – Patients (medical domain)**

  ```text
  src/views/apps/medical/patients/
  ├── List.tsx      # /apps/medical/patients
  ├── Create.tsx    # /apps/medical/patients/create
  └── Edit.tsx      # /apps/medical/patients/:id/edit
  ```

- **Shared components**
  - Location: `src/components/<domain>/<entity>/`
  - Example:

  ```text
  src/components/medical/patients/
  ├── PatientForm.tsx      # shared between Create + Edit
  ├── PatientsTable.tsx    # table rendering for list
  └── PatientFilters.tsx   # search & filter controls
  ```

### 3.2 Context & Types

- **Context**
  - Location: `src/context/<Domain>Context/<Entity>Context.tsx`
  - Must expose at least:
    - `items`, `loading`, `error`
    - `addX`, `updateX`, `deleteX`, `refetch`
  - Use SWR + fetchers, **follow the Patients example in `EXAMPLE_API_FETCHING.md`**.

- **Types**
  - Location: `src/types/<domain>/<entity>.ts`
  - Define entity interfaces and any related enums.

---

## 4. Routing & Navigation

### 4.1 Routes

- **Main router**: `src/routes/Router.tsx`
  - Use `Loadable(lazy(() => import('...')))` for all view imports.
  - **Every CRUD page (List, Create, Edit) must be registered here.**

- **Pattern – Patients CRUD**

  ```ts
  // Top of Router.tsx
  const PatientsList = Loadable(lazy(() => import('../views/apps/medical/patients/List')));
  const PatientsCreate = Loadable(lazy(() => import('../views/apps/medical/patients/Create')));
  const PatientsEdit = Loadable(lazy(() => import('../views/apps/medical/patients/Edit')));

  // Inside FullLayout children
  {
    path: '/apps/medical/patients',
    element: <PatientsList />,
  },
  {
    path: '/apps/medical/patients/create',
    element: <PatientsCreate />,
  },
  {
    path: '/apps/medical/patients/:id/edit',
    element: <PatientsEdit />,
  },
  ```

### 4.2 Sidebar / Menu

- **Vertical sidebar**: `src/layouts/full/vertical/sidebar/Sidebaritems.ts`
- **Horizontal menu**: `src/layouts/full/horizontal/MenuData.ts`

Rules:

- Every new page **must** be present in:
  - Router config
  - Vertical sidebar data
  - Horizontal menu data
- Use Iconify icon ids (e.g. `"solar:hospital-line-duotone"`).

---

## 5. i18n Rules (EN + AR)

### 5.1 Never Hard‑Code UI Text

- Do **not** hard‑code user‑facing strings in components.
- Always use `useTranslation()` + translation keys.

### 5.2 Where Translations Live

- English: `src/utils/languages/en/*.json`
- Arabic: `src/utils/languages/ar/*.json`
- For every new key, **add it in both languages** with the same key.

### 5.3 Component Usage Pattern

```ts
import { useTranslation } from 'react-i18next';

const PatientsList = () => {
  const { t } = useTranslation('patients'); // namespace

  return (
    <>
      <BreadcrumbComp title={t('list.title')} items={...} />
      {/* ... */}
      <FormLabel>{t('form.fullName.label')}</FormLabel>
    </>
  );
};
```

### 5.4 Key Naming Guidelines

- Use semantic keys, for example:
  - `patients:list.title`
  - `patients:form.fullName.label`
  - `patients:form.fullName.placeholder`
  - `common:actions.add`, `common:actions.edit`, `common:actions.delete`
  - `common:confirmDelete.title`, `common:confirmDelete.message`
- Ensure RTL behavior is handled via the global i18n setup (direction switching for Arabic).

---

## 6. Forms – Standard Patterns

**All forms must follow a consistent pattern**, based on the provided examples:

- `RegistrationFormCode`
- `StudentEnrollmentFormCode`
- `EcommFormWizardCode`

### 6.1 Base Imports

Always use:

```ts
import { useForm, useFieldArray } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from 'src/components/ui/form';

import { Input } from 'src/components/ui/input';
import { Button } from 'src/components/ui/button';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'src/components/ui/select';

import { Checkbox } from 'src/components/ui/checkbox';
import { Switch } from 'src/components/ui/switch';
import { Icon } from '@iconify/react';
```

Add extras only when needed:

- `Popover`, `PopoverContent`, `PopoverTrigger`
- `Calendar`
- `RadioGroup`, `RadioGroupItem`
- `Card`, `CardContent`, `CardHeader`, `CardTitle`
- `Separator`
- `cn` helper from `src/lib/utils`
- `format` from `date-fns`

### 6.2 Schema & Default Values

- **Always** define a Zod schema.
- **Default values must fully match the schema shape**, including nested objects and arrays.

Example (pattern from Registration‑style form, using i18n messages):

```ts
const formSchema = z.object({
  fullName: z
    .string({ error: t('errors.fullNameRequired') })
    .min(1, t('errors.fullNameRequired')),
  email: z
    .string({ error: t('errors.emailRequired') })
    .email(t('errors.invalidEmail')),
  age: z
    .number({ error: t('errors.ageRequired') })
    .int(t('errors.ageInteger'))
    .min(18, t('errors.ageMin')),
  address: z.object({
    street: z
      .string({ error: t('errors.streetRequired') })
      .min(1, t('errors.streetRequired')),
    city: z
      .string({ error: t('errors.cityRequired') })
      .min(1, t('errors.cityRequired')),
    zipCode: z
      .string({ error: t('errors.zipRequired') })
      .regex(/^\d{5}$/, t('errors.zipInvalid')),
  }),
  phoneNumbers: z
    .array(
      z
        .string({ error: t('errors.phoneRequired') })
        .min(1, t('errors.phoneRequired')),
    )
    .min(1, t('errors.phoneAtLeastOne')),
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract'], {
    errorMap: () => ({ message: t('errors.employmentTypeRequired') }),
  }),
  skills: z.array(z.string()).min(1, t('errors.skillsAtLeastOne')),
  openToRemote: z.boolean().default(false),
});
```

> **Important**: Do not hard‑code English error strings; always use `t('...')`.

### 6.3 Handling Numbers

Use the same pattern as in the examples (for `age`, `quantity`, `unitPrice`, etc.):

```tsx
<Input
  type="number"
  {...field}
  value={
    field.value === undefined || field.value === null
      ? ''
      : String(field.value)
  }
  onChange={(event) =>
    field.onChange(
      event.target.value === '' ? undefined : +event.target.value,
    )
  }
/>
```

### 6.4 Dynamic Arrays (`useFieldArray`)

Use `useFieldArray` for repeatable fields like `phoneNumbers`, `subjects`, `cartItems`:

- Follow `RegistrationFormCode`, `StudentEnrollmentFormCode`, `EcommFormWizardCode`.
- Rules:
  - **Do not allow deleting the last required item** when a minimum of one is needed.
  - Use Iconify icons for add/remove buttons (e.g. `lucide:plus`, `solar:trash-bin-trash-linear`).
  - Show validation messages via `<FormMessage />` or `form.formState.errors.*` for arrays.

### 6.5 Date & Calendar Fields

Use **Popover + Calendar** pattern as in `StudentEnrollmentFormCode`:

- `format(field.value, 'PPP')` from `date-fns`.
- `cn` helper for conditional ‘muted’ text style.
- Disable invalid dates as needed.

### 6.6 Wizard / Multi‑Step Forms

For complex flows (like checkout or multi‑step intake), follow `EcommFormWizardCode`:

- Track `currentStep` via `useState`.
- Use `form.trigger([...fields])` per step to validate before moving forward.
- Build a stepper header with numbered circles and connecting lines.
- Last step shows a **review / summary** section.

---

## 7. Tables & List Pages

### 7.1 Table Components (TanStack)

For complex/paginated lists, follow `src/components/react-tables/pagination/page.tsx`:

- Use TanStack React Table:
  - `useReactTable`
  - `getCoreRowModel`
  - `getFilteredRowModel`
  - `getSortedRowModel`
  - `getPaginationRowModel`
- Wrap in `TitleIconCard` when appropriate.
- Show:
  - Column headers via `flexRender(header.column.columnDef.header, header.getContext())`.
  - Body rows via `table.getRowModel().rows`.
  - Footer controls:
    - Row count
    - `Page X of Y`
    - “Go to page” numeric input
    - Page size `<Select>` (e.g. `[10, 15, 20, 25]`)
    - Pagination buttons:
      - First: `IconChevronsLeft`
      - Previous: `IconChevronLeft`
      - Next: `IconChevronRight`
      - Last: `IconChevronsRight`

#### CSV Download Pattern

If the list needs export:

- Implement the `handleDownload` pattern from `PaginationTable`:
  - Build `headers` and `rows` arrays.
  - Convert to CSV string with `join(',')` and `join('\n')`.
  - Use `Blob` + `URL.createObjectURL` + hidden `<a>` to trigger download.

### 7.2 List Page Wrapper

Follow the `Invoice List` pattern (`src/views/apps/invoice/List.tsx`):

- Wrap in the proper provider (e.g. `InvoiceProvider`) if the module uses a context.
- Always render `BreadcrumbComp` with proper crumb items.
- Wrap the main list/table in `CardBox` or `TitleIconCard`.

Generic pattern for any **List** page:

```tsx
import { useTranslation } from 'react-i18next';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import CardBox from 'src/components/shared/CardBox';
import { EntityProvider } from 'src/context/<Domain>Context/<Entity>Context';
import EntityList from 'src/components/apps/<domain>/<entity>/Entity-list';

const BCrumb = [
  { to: '/', title: 'Home' },        // replace with i18n if needed
  { title: '<Domain>' },
  { title: '<Entity List>' },
];

function List() {
  const { t } = useTranslation('<entity>');

  return (
    <EntityProvider>
      <BreadcrumbComp title={t('list.title')} items={BCrumb} />
      <CardBox>
        <EntityList />
      </CardBox>
    </EntityProvider>
  );
}

export default List;
```

### 7.3 Delete Button – Global Sweet Alert Pattern

All tables must use the **same delete confirmation UX** (Sweet Alert–style), not ad‑hoc `window.confirm`.

Rules:

- Implement a shared helper:
  - `src/components/shared/ConfirmDelete.tsx` **or**
  - `src/hooks/useConfirmDelete.ts`
- Behavior:
  - Show localized confirmation dialog (title, message, confirm, cancel).
  - Return a Promise that resolves to `true` on confirm, `false` on cancel **or** executes a provided callback on confirm.
  - Use i18n:
    - `common:confirmDelete.title`
    - `common:confirmDelete.message`
    - `common:actions.delete`
    - `common:actions.cancel`

Usage inside a table row action:

```tsx
const { confirmDelete } = useConfirmDelete();

<Button
  variant="destructive"
  onClick={async () => {
    const ok = await confirmDelete({
      title: t('common:confirmDelete.title'),
      message: t('common:confirmDelete.message'),
    });
    if (!ok) return;
    await deleteEntity(row.original.id);
  }}
>
  <Icon icon="solar:trash-bin-minimalistic-outline" height={18} />
</Button>
```

Never implement a custom confirmation in each component; always use this shared solution.

---

## 8. API Fetching & State (SWR + Context)

Follow the **Patients example** defined in `EXAMPLE_API_FETCHING.md`.

### 8.1 Fetchers

Use global fetchers or domain‑specific ones:

- `getFetcher`
- `postFetcher`
- `putFetcher`
- `deleteFetcher`

Or when needed (e.g. special auth headers), use a dedicated fetcher like:

- `getMedicalFetcher`, `postMedicalFetcher`, etc.

Guidelines:

- Base URL from `import.meta.env.VITE_API_URL`.
- Authorization header from `localStorage` token (if backend requires auth).
- For non‑2xx responses:
  - Throw an `Error` so SWR’s `error` state is set and can be handled in UI.

### 8.2 Context per Entity

For each major entity:

- Create a Context file in `src/context/<Domain>Context/<Entity>Context.tsx` that:
  - Uses `useSWR('/api/.../entity', getFetcher, { revalidateOnFocus: true, revalidateOnReconnect: true })`.
  - Normalizes SWR data into `items`, `loading`, `error`.
  - Exposes `addX`, `updateX`, `deleteX` which:
    - Use `mutate` for optimistic updates.
    - Revalidate after mutations.
  - Exposes `refetch` as `mutate()` wrapper.
- Wrap feature views inside `<EntityProvider>`.

### 8.3 Components Usage

- List pages should consume context:

  ```ts
  const {
    patients,
    loading,
    error,
    deletePatient,
    refetch,
  } = useContext(PatientsContext);
  ```

- Provide:
  - Loading state (e.g. full‑page `Spinner`).
  - Error state with retry button.
  - Data grid with filters/search using local `useState`.

---

## 9. CRUD Module Blueprint (Apply to Every Entity)

For every major entity (**patients, doctors, rooms, revenues, custody, treasury, employees, shifts, inventory, complaints, etc.**) follow this complete pattern:

1. **Types**
   - File: `src/types/<domain>/<entity>.ts`
   - Define full entity shape + enums (status, type, etc.).
2. **Context**
   - File: `src/context/<Domain>Context/<Entity>Context.tsx`
   - Responsibilities:
     - Fetch list data via SWR.
     - Expose `items`, `loading`, `error`.
     - Provide `addX`, `updateX`, `deleteX`, `refetch`.
     - Use optimistic updates where appropriate.
3. **Views**
   - Directory: `src/views/apps/<domain>/<entity>/`
   - Files:
     - `List.tsx`
       - Uses context list
       - Renders `<EntityTable />`
       - Includes filters
       - Uses global delete confirmation
       - All text via i18n
     - `Create.tsx`
       - Uses `<EntityForm mode="create" />`
       - On success: redirect to list with Router `navigate`.
     - `Edit.tsx`
       - Reads `:id` from React Router params
       - Pre‑fills form from context or fetch by id
       - Uses `<EntityForm mode="edit" />`
4. **Form Component**
   - File: `src/components/<domain>/<entity>/<Entity>Form.tsx`
   - Uses `Form`, `FormField`, `FormItem` etc.
   - Defines Zod schema and React Hook Form setup.
   - Accepts props like `mode`, `defaultValues`, `onSubmit`.
   - All labels/placeholders/errors via i18n.
5. **Table & Other Components**
   - Tables: `src/components/<domain>/<entity>/<Entity>Table.tsx`
   - Filters, side cards, widgets in the same folder.
6. **Routing**
   - Add three routes to `src/routes/Router.tsx` as described above.
7. **Menus**
   - Add at least the List route to:
     - `src/layouts/full/vertical/sidebar/Sidebaritems.ts`
     - `src/layouts/full/horizontal/MenuData.ts`
8. **i18n**
   - Add all strings to `en` and `ar` language files.
   - Use `useTranslation` in components.
   - **No hard‑coded Arabic or English strings** inside TSX.

---

## 10. UI & Layout Conventions

### 10.1 Grid Layout

- Default page container:

```tsx
<div className="grid grid-cols-12 gap-7">
  <div className="col-span-12">
    {/* main card or table */}
  </div>
</div>
```

### 10.2 Cards

- For grouping content on a page:
  - Use Shadcn card primitives:
    - `Card`
    - `CardHeader`
    - `CardTitle`
    - `CardContent`
  - For dashboard widgets, reuse `TitleIconCard` and existing widgets where possible.

### 10.3 Dark Mode

- Respect existing theme:
  - Use combinations like:
    - `bg-white dark:bg-darkgray`
    - `text-bodytext dark:text-white`
  - Do not override global dark mode logic.

### 10.4 Icons

- Always use Iconify:

```ts
import { Icon } from '@iconify/react';

<Icon icon="solar:user-line-duotone" className="w-5 h-5" />;
```

---

## 11. Summary – Checklist for New Features

When adding a new feature or CRUD module, the agent must:

1. **Design the entity**
   - Use business rules from `PROJECT_CONTENT_GUIDE.md`.
   - Plan for `branchId` (future multi‑branch).
2. **Create types**
   - `src/types/<domain>/<entity>.ts`.
3. **Create context**
   - `src/context/<Domain>Context/<Entity>Context.tsx` (SWR + CRUD).
4. **Create views**
   - `List.tsx`, `Create.tsx`, `Edit.tsx` under `src/views/apps/<domain>/<entity>/`.
5. **Create shared components**
   - `<Entity>Form`, `<Entity>Table`, `<Entity>Filters` in `src/components/<domain>/<entity>/`.
6. **Wire up routes**
   - Add them in `Router.tsx` using `Loadable` + `lazy`.
   - Follow `/apps/<domain>/<entity>`, `/create`, `/:id/edit` paths.
7. **Register menus**
   - Add to vertical sidebar and horizontal menu.
8. **Apply i18n**
   - Add keys to `en` and `ar` language files.
   - Use `useTranslation` for all UI text.
9. **Apply common patterns**
   - Forms: React Hook Form + Zod + reusable form components.
   - Tables: TanStack Table + CSV export + shared Sweet Alert delete.
   - Data: SWR + context + shared fetchers.

Following this guide ensures a **clean structure**, **consistent UX**, and **bilingual (AR/EN)** behavior across all NF dashboard modules the agent creates or modifies.

