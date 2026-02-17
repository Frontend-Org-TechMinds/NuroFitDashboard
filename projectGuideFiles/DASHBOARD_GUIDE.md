# Dashboard Project - Complete Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [How It Works](#how-it-works)
5. [Adding New Pages/Routes](#adding-new-pagesroutes)
6. [Adding New Components](#adding-new-components)
7. [Navigation & Sidebar](#navigation--sidebar)
8. [Key Patterns & Conventions](#key-patterns--conventions)
9. [Medical Project Adaptation](#medical-project-adaptation)

---

## 🎯 Project Overview

This is a **React + TypeScript Dashboard** built with:
- **Vite** as the build tool
- **React Router v7** for routing
- **Tailwind CSS** for styling
- **Shadcn UI** and **Radix UI** components
- **ApexCharts** and **Recharts** for data visualization
- **React Hook Form** for form handling
- **MSW (Mock Service Worker)** for API mocking

The dashboard includes:
- 3 different dashboard layouts
- Multiple app modules (E-commerce, Blog, Calendar, Chat, etc.)
- Form components and validation
- Charts and data visualization
- Tables (React Table & Shadcn)
- Authentication pages
- Theme customization

---

## 🛠 Technology Stack

### Core
- **React 19.2.0** - UI library
- **TypeScript 5.5.4** - Type safety
- **Vite 5.4.11** - Build tool & dev server

### UI Libraries
- **Tailwind CSS 4.1.6** - Utility-first CSS
- **Shadcn UI** - Component library
- **Radix UI** - Headless UI primitives
- **Headless UI** - Unstyled components
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Tabler Icons** - Additional icons

### Routing & State
- **React Router 7.0.2** - Client-side routing
- **Context API** - State management (CustomizerContext, DashboardContext)

### Forms & Validation
- **React Hook Form 7.63.0** - Form handling
- **Zod 4.1.12** - Schema validation
- **@hookform/resolvers** - Form validation integration

### Charts & Data Visualization
- **ApexCharts 3.48.0** - Advanced charts
- **Recharts 2.15.4** - React chart library

### Other Key Libraries
- **@tanstack/react-table** - Powerful table component
- **React Big Calendar** - Calendar component
- **TipTap** - Rich text editor
- **i18next** - Internationalization
- **MSW** - API mocking for development

---

## 📁 Project Structure

```
src/
├── api/                    # API calls and mock data
│   └── mocks/              # Mock Service Worker handlers
│
├── assets/                 # Images, icons, SVGs
│
├── components/             # Reusable UI components
│   ├── apps/              # App-specific components
│   ├── charts/            # Chart components
│   ├── dashboards/        # Dashboard widgets
│   ├── form-components/   # Form elements
│   ├── shadcn-ui/         # Shadcn UI components
│   ├── ui/                # Base UI components (card, button, etc.)
│   └── widgets/           # Widget components
│
├── context/               # React Context providers
│   ├── CustomizerContext.tsx
│   └── DashboardContext/
│
├── css/                   # Global styles
│   └── globals.css
│
├── guards/                # Route guards (authentication)
│
├── hooks/                 # Custom React hooks
│
├── layouts/               # Layout components
│   ├── blank/            # Blank layout (auth pages)
│   └── full/             # Full layout (main dashboard)
│       ├── vertical/     # Vertical sidebar layout
│       └── horizontal/   # Horizontal menu layout
│
├── lib/                   # Utility libraries
│   └── utils.ts          # Helper functions (cn, etc.)
│
├── routes/                # Route configuration
│   └── Router.tsx        # Main router setup
│
├── types/                 # TypeScript type definitions
│   ├── apps/             # App-specific types
│   └── layout/           # Layout types
│
├── utils/                 # Utility functions
│   ├── i18n.ts           # Internationalization setup
│   └── languages/        # Translation files
│
├── views/                 # Page components (views)
│   ├── apps/             # App pages
│   ├── authentication/   # Auth pages
│   ├── charts/           # Chart demo pages
│   ├── dashboard/        # Dashboard pages
│   ├── forms/            # Form demo pages
│   ├── pages/            # Other pages
│   └── widgets/          # Widget demo pages
│
├── App.tsx                # Root component
└── main.tsx              # Entry point
```

---

## ⚙️ How It Works

### 1. **Application Entry Point**
- `main.tsx` initializes the app
- Sets up MSW (Mock Service Worker) for API mocking
- Wraps app with Context providers
- Renders `<App />` component

### 2. **Routing System**
- `App.tsx` uses `RouterProvider` from React Router
- `Router.tsx` defines all routes using `createBrowserRouter`
- Routes are lazy-loaded using `Loadable` wrapper
- Two main layouts:
  - **FullLayout**: Dashboard with sidebar/header
  - **BlankLayout**: Auth pages, landing pages

### 3. **Layout System**
- **FullLayout**: Contains sidebar, header, and main content area
- Supports vertical and horizontal menu layouts
- Includes theme customizer
- Uses `<Outlet />` to render child routes

### 4. **Component Architecture**
- **Views**: Page-level components in `src/views/`
- **Components**: Reusable UI components in `src/components/`
- **UI Components**: Base components in `src/components/ui/`
- Components use Tailwind CSS for styling
- Dark mode support built-in

### 5. **State Management**
- Uses React Context API:
  - `CustomizerContext`: Theme, layout, sidebar state
  - `DashboardContext`: Dashboard-specific state
- No Redux/Zustand needed for this project

### 6. **Styling System**
- Tailwind CSS utility classes
- Custom CSS in `src/css/globals.css`
- Dark mode via `dark:` prefix
- Responsive design with breakpoints (sm, md, lg, xl)

---

## ➕ Adding New Pages/Routes

### Step-by-Step Guide

#### **Step 1: Create the Page Component**

Create your page component in `src/views/`:

```typescript
// src/views/apps/medical/Patients.tsx
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';

const Patients = () => {
  return (
    <div className="grid grid-cols-12 gap-7">
      <div className="col-span-12">
        <Card>
          <CardHeader>
            <CardTitle>Patients Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Your patient management content here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Patients;
```

#### **Step 2: Add Route to Router.tsx**

Open `src/routes/Router.tsx` and add:

```typescript
// 1. Import your component (lazy-loaded)
const Patients = Loadable(lazy(() => import('../views/apps/medical/Patients')));

// 2. Add route in the Router array (inside FullLayout children)
{
  path: '/apps/medical/patients',
  element: <Patients />,
},
```

#### **Step 3: Add to Sidebar Menu**

Edit `src/layouts/full/vertical/sidebar/Sidebaritems.ts`:

```typescript
{
  id: 10,
  name: "Medical",
  icon: "solar:hospital-line-duotone",
  items: [
    {
      heading: "Medical Management",
      children: [
        {
          name: "Patients",
          icon: "solar:user-heart-line-duotone",
          id: uniqueId(),
          url: "/apps/medical/patients",
        },
        {
          name: "Appointments",
          icon: "solar:calendar-line-duotone",
          id: uniqueId(),
          url: "/apps/medical/appointments",
        },
      ],
    },
  ],
},
```

**Also update horizontal menu** in `src/layouts/full/horizontal/MenuData.ts`:

```typescript
{
  id: uniqueId(),
  title: "Medical",
  icon: "solar:hospital-line-duotone",
  href: "",
  children: [
    {
      title: "Patients",
      icon: "solar:user-heart-line-duotone",
      id: uniqueId(),
      href: "/apps/medical/patients",
    },
  ],
},
```

#### **Complete Example: Adding a Medical Appointments Page**

1. **Create the component:**
```typescript
// src/views/apps/medical/Appointments.tsx
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';

const Appointments = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Appointments</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Your appointments content */}
      </CardContent>
    </Card>
  );
};

export default Appointments;
```

2. **Add to Router.tsx:**
```typescript
// Add import at top
const Appointments = Loadable(lazy(() => import('../views/apps/medical/Appointments')));

// Add route
{ path: '/apps/medical/appointments', element: <Appointments /> },
```

3. **Add to sidebar menus** (both vertical and horizontal)

---

## 🧩 Adding New Components

### Creating Reusable Components

#### **Step 1: Create Component File**

```typescript
// src/components/medical/PatientCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';

interface PatientCardProps {
  name: string;
  age: number;
  condition: string;
}

export const PatientCard = ({ name, age, condition }: PatientCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Age: {age}</p>
        <p>Condition: {condition}</p>
      </CardContent>
    </Card>
  );
};
```

#### **Step 2: Use in Your Page**

```typescript
import { PatientCard } from 'src/components/medical/PatientCard';

const Patients = () => {
  return (
    <div className="grid grid-cols-12 gap-7">
      <div className="md:col-span-4 col-span-12">
        <PatientCard name="John Doe" age={45} condition="Hypertension" />
      </div>
    </div>
  );
};
```

### Using Existing UI Components

The dashboard includes many pre-built components:

- **Cards**: `src/components/ui/card.tsx`
- **Buttons**: `src/components/ui/button.tsx`
- **Tables**: `src/components/ui/table.tsx`
- **Forms**: `src/components/ui/input.tsx`, `select.tsx`, etc.
- **Dialogs**: `src/components/ui/dialog.tsx`
- **Charts**: Check `src/components/charts/`

Example:
```typescript
import { Button } from 'src/components/ui/button';
import { Card, CardContent } from 'src/components/ui/card';
import { Input } from 'src/components/ui/input';

// Use them in your component
```

---

## 🧭 Navigation & Sidebar

### How Navigation Works

1. **Sidebar Menu Data**: Defined in `Sidebaritems.ts` (vertical) and `MenuData.ts` (horizontal)
2. **Menu Structure**: Hierarchical with headings and children
3. **Icons**: Uses Iconify icons (format: `"solar:icon-name-line-duotone"`)
4. **URLs**: Must match routes defined in `Router.tsx`

### Menu Item Structure

```typescript
{
  id: uniqueId(),
  name: "Menu Name",           // Display name
  icon: "solar:icon-name",     // Iconify icon
  url: "/path/to/page",        // Route path
  badge: true,                 // Optional badge
  badgeContent: "New",         // Badge text
  disabled: false,             // Disable menu item
  children: [                  // Submenu items
    {
      name: "Submenu",
      url: "/submenu/path",
    }
  ]
}
```

### Adding Menu Items

1. **Vertical Sidebar**: Edit `src/layouts/full/vertical/sidebar/Sidebaritems.ts`
2. **Horizontal Menu**: Edit `src/layouts/full/horizontal/MenuData.ts`
3. Ensure the `url` matches a route in `Router.tsx`

---

## 📐 Key Patterns & Conventions

### 1. **File Naming**
- Components: PascalCase (`PatientCard.tsx`)
- Pages/Views: PascalCase (`Patients.tsx`)
- Utilities: camelCase (`utils.ts`)

### 2. **Component Structure**
```typescript
import React from 'react';
import { Card } from 'src/components/ui/card';

const ComponentName = () => {
  return (
    <div className="grid grid-cols-12 gap-7">
      {/* Content */}
    </div>
  );
};

export default ComponentName;
```

### 3. **Grid Layout**
Uses Tailwind's grid system:
```typescript
<div className="grid grid-cols-12 gap-7">
  <div className="lg:col-span-6 md:col-span-12 col-span-12">
    {/* Responsive column */}
  </div>
</div>
```

### 4. **Dark Mode**
All components support dark mode:
```typescript
className="bg-white dark:bg-darkgray text-bodytext dark:text-white"
```

### 5. **Icons**
Use Iconify icons:
```typescript
import { Icon } from '@iconify/react';

<Icon icon="solar:user-line-duotone" className="w-5 h-5" />
```

### 6. **Forms**
Use React Hook Form with Zod:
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

---

## 🏥 Medical Project Adaptation

### Suggested Structure for Medical Dashboard

#### **1. Create Medical App Pages**

```
src/views/apps/medical/
├── Patients.tsx              # Patient list/management
├── PatientDetail.tsx        # Individual patient view
├── Appointments.tsx         # Appointment scheduling
├── AppointmentsCalendar.tsx # Calendar view
├── Prescriptions.tsx        # Prescription management
├── MedicalRecords.tsx       # Patient records
├── Doctors.tsx              # Doctor management
└── Reports.tsx              # Medical reports
```

#### **2. Create Medical Components**

```
src/components/medical/
├── PatientCard.tsx          # Patient card widget
├── AppointmentCard.tsx      # Appointment card
├── PrescriptionForm.tsx     # Prescription form
├── VitalSignsChart.tsx      # Vital signs visualization
└── MedicalHistory.tsx       # Patient history component
```

#### **3. Suggested Routes**

```typescript
// Add to Router.tsx
{ path: '/apps/medical/patients', element: <Patients /> },
{ path: '/apps/medical/patients/:id', element: <PatientDetail /> },
{ path: '/apps/medical/appointments', element: <Appointments /> },
{ path: '/apps/medical/appointments/calendar', element: <AppointmentsCalendar /> },
{ path: '/apps/medical/prescriptions', element: <Prescriptions /> },
{ path: '/apps/medical/records', element: <MedicalRecords /> },
{ path: '/apps/medical/doctors', element: <Doctors /> },
{ path: '/apps/medical/reports', element: <Reports /> },
```

#### **4. Medical-Specific Features to Add**

- **Patient Management**: CRUD operations for patients
- **Appointment Scheduling**: Calendar integration
- **Prescription Management**: Form for prescriptions
- **Medical Records**: Document management
- **Vital Signs Tracking**: Charts for patient vitals
- **Doctor Dashboard**: Doctor-specific views
- **Reports**: Generate medical reports
- **Notifications**: Appointment reminders, alerts

#### **5. Example Medical Page**

```typescript
// src/views/apps/medical/Patients.tsx
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { PatientCard } from 'src/components/medical/PatientCard';

const Patients = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="grid grid-cols-12 gap-7">
      <div className="col-span-12">
        <Card>
          <CardHeader>
            <CardTitle>Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <Input
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-12 gap-4">
              {/* Patient cards */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Patients;
```

---

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| `src/routes/Router.tsx` | All route definitions |
| `src/layouts/full/FullLayout.tsx` | Main dashboard layout |
| `src/layouts/full/vertical/sidebar/Sidebaritems.ts` | Vertical sidebar menu |
| `src/layouts/full/horizontal/MenuData.ts` | Horizontal menu |
| `src/components/ui/` | Base UI components |
| `src/context/CustomizerContext.tsx` | Theme/layout context |
| `src/lib/utils.ts` | Utility functions (cn helper) |

---

## 💡 Tips for Medical Project

1. **Start Small**: Begin with one module (e.g., Patients) and expand
2. **Reuse Components**: Use existing cards, tables, forms
3. **Follow Patterns**: Look at existing apps (E-commerce, Blog) for reference
4. **Use Charts**: Leverage ApexCharts for patient data visualization
5. **Forms**: Use React Hook Form for patient forms, prescriptions
6. **Tables**: Use TanStack Table for patient lists
7. **Calendar**: Use React Big Calendar for appointments
8. **Responsive**: Always test on mobile (medical staff use tablets/phones)

---

## 🎨 Customization

### Theme Customization
- Edit `src/context/CustomizerContext.tsx`
- Modify colors in `src/css/globals.css`
- Use Tailwind config for custom colors

### Layout Customization
- Modify `FullLayout.tsx` for layout changes
- Edit sidebar in `Sidebar.tsx`
- Header customization in `Header.tsx`

---

## 📖 Additional Resources

- **React Router Docs**: https://reactrouter.com/
- **Tailwind CSS**: https://tailwindcss.com/
- **Shadcn UI**: https://ui.shadcn.com/
- **React Hook Form**: https://react-hook-form.com/
- **ApexCharts**: https://apexcharts.com/

---

**Happy Coding! 🎉**

For questions or issues, refer to existing code patterns in the dashboard.
