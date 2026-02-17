# Quick Reference Card

## 🚀 Project Overview
- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **UI Library**: Shadcn UI + Radix UI
- **Routing**: React Router v7
- **Forms**: React Hook Form + Zod

## 📁 Key Directories

| Directory | Purpose |
|-----------|---------|
| `src/views/` | Page components (create new pages here) |
| `src/components/` | Reusable components |
| `src/routes/` | Route configuration |
| `src/layouts/` | Layout components |
| `src/components/ui/` | Base UI components (Card, Button, etc.) |

## ➕ Adding a New Page (3 Steps)

### 1. Create Page Component
```typescript
// src/views/apps/medical/YourPage.tsx
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';

const YourPage = () => {
  return (
    <Card>
      <CardHeader><CardTitle>Your Page</CardTitle></CardHeader>
      <CardContent>Content here</CardContent>
    </Card>
  );
};

export default YourPage;
```

### 2. Add Route
```typescript
// src/routes/Router.tsx
// Import
const YourPage = Loadable(lazy(() => import('../views/apps/medical/YourPage')));

// Add route (inside FullLayout children)
{ path: '/apps/medical/your-page', element: <YourPage /> },
```

### 3. Add to Menu
```typescript
// src/layouts/full/vertical/sidebar/Sidebaritems.ts
{
  name: "Your Page",
  icon: "solar:icon-name-line-duotone",
  id: uniqueId(),
  url: "/apps/medical/your-page",
}
```

## 🎨 Common Components

```typescript
// Card
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';

// Button
import { Button } from 'src/components/ui/button';

// Input
import { Input } from 'src/components/ui/input';

// Table
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from 'src/components/ui/table';

// Dialog/Modal
import { Dialog, DialogContent, DialogHeader, DialogTitle } from 'src/components/ui/dialog';
```

## 📐 Layout Pattern

```typescript
<div className="grid grid-cols-12 gap-7">
  <div className="lg:col-span-6 md:col-span-12 col-span-12">
    {/* Responsive column */}
  </div>
</div>
```

## 🎯 Common Tasks

### Add a Form
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(1),
});

const form = useForm({
  resolver: zodResolver(schema),
});
```

### Add a Chart
```typescript
import dynamic from 'next/dynamic';
const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });
// Or use Recharts components from src/components/charts/
```

### Add Icons
```typescript
import { Icon } from '@iconify/react';
<Icon icon="solar:user-line-duotone" className="w-5 h-5" />
```

## 🔍 File Locations

| What | Where |
|------|-------|
| Routes | `src/routes/Router.tsx` |
| Vertical Menu | `src/layouts/full/vertical/sidebar/Sidebaritems.ts` |
| Horizontal Menu | `src/layouts/full/horizontal/MenuData.ts` |
| Main Layout | `src/layouts/full/FullLayout.tsx` |
| Theme Context | `src/context/CustomizerContext.tsx` |

## 🏥 Medical Project Structure

```
src/views/apps/medical/
├── Patients.tsx
├── Appointments.tsx
├── Prescriptions.tsx
└── MedicalRecords.tsx

src/components/medical/
├── PatientCard.tsx
└── AppointmentCard.tsx
```

## ⚡ Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 💡 Tips

1. **Always use existing UI components** from `src/components/ui/`
2. **Follow the grid pattern** (`grid grid-cols-12 gap-7`)
3. **Use Iconify icons** (format: `solar:icon-name-line-duotone`)
4. **Check existing pages** for patterns (see `src/views/apps/`)
5. **Dark mode** is automatic with `dark:` prefix

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| 404 Error | Check route path matches exactly |
| Menu not showing | Add to both Sidebaritems.ts AND MenuData.ts |
| Import error | Check file path and export statement |
| Styling broken | Verify Tailwind classes and imports |

---

**See `DASHBOARD_GUIDE.md` for complete documentation!**
