# Practical Example: Adding a Medical Patients Page

This guide shows you **exactly** how to add a new medical page step-by-step.

## Step 1: Create the Page Component

Create the file: `src/views/apps/medical/Patients.tsx`

```typescript
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Icon } from '@iconify/react';

const BCrumb = [
  {
    to: '/',
    title: 'Home',
  },
  {
    title: 'Medical',
  },
  {
    title: 'Patients',
  },
];

const Patients = () => {
  return (
    <>
      <BreadcrumbComp title="Patients Management" items={BCrumb} />
      
      <div className="grid grid-cols-12 gap-7">
        {/* Search Bar */}
        <div className="col-span-12">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Patients</CardTitle>
                <Button>
                  <Icon icon="solar:add-circle-line-duotone" className="w-5 h-5 mr-2" />
                  Add Patient
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Input
                placeholder="Search patients by name, ID, or condition..."
                className="max-w-md"
              />
            </CardContent>
          </Card>
        </div>

        {/* Patient Cards Grid */}
        <div className="md:col-span-4 col-span-12">
          <Card>
            <CardHeader>
              <CardTitle>John Doe</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Age: 45</p>
              <p className="text-sm text-muted-foreground">Condition: Hypertension</p>
              <Button className="mt-4 w-full" variant="outline">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-4 col-span-12">
          <Card>
            <CardHeader>
              <CardTitle>Jane Smith</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Age: 32</p>
              <p className="text-sm text-muted-foreground">Condition: Diabetes</p>
              <Button className="mt-4 w-full" variant="outline">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-4 col-span-12">
          <Card>
            <CardHeader>
              <CardTitle>Mike Johnson</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Age: 28</p>
              <p className="text-sm text-muted-foreground">Condition: Asthma</p>
              <Button className="mt-4 w-full" variant="outline">
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Patients;
```

## Step 2: Add Route to Router.tsx

Open `src/routes/Router.tsx` and:

**2a. Add the import at the top** (around line 55, with other app imports):

```typescript
const Patients = Loadable(lazy(() => import('../views/apps/medical/Patients')));
```

**2b. Add the route** (inside the `FullLayout` children array, around line 220):

```typescript
{ path: '/apps/medical/patients', element: <Patients /> },
```

## Step 3: Add to Vertical Sidebar Menu

Open `src/layouts/full/vertical/sidebar/Sidebaritems.ts`

Find a good place to add (maybe after the Apps section, around line 200-300), add:

```typescript
{
  id: 10, // Use a unique ID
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
        {
          name: "Prescriptions",
          icon: "solar:document-medicine-line-duotone",
          id: uniqueId(),
          url: "/apps/medical/prescriptions",
        },
      ],
    },
  ],
},
```

## Step 4: Add to Horizontal Menu (Optional)

Open `src/layouts/full/horizontal/MenuData.ts`

Add similar structure:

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
    {
      title: "Appointments",
      icon: "solar:calendar-line-duotone",
      id: uniqueId(),
      href: "/apps/medical/appointments",
    },
  ],
},
```

## Step 5: Test Your New Page

1. Start the dev server: `npm run dev`
2. Navigate to: `http://localhost:5173/apps/medical/patients`
3. Check the sidebar - you should see "Medical" menu with "Patients" option
4. Click it to see your new page!

## Common Issues & Solutions

### Issue: Page shows 404
- **Solution**: Check that the route path in `Router.tsx` matches exactly
- Make sure the import path is correct

### Issue: Menu item doesn't appear
- **Solution**: Check that you added it to BOTH `Sidebaritems.ts` AND `MenuData.ts`
- Verify the `url` matches the route path exactly

### Issue: Component not found
- **Solution**: Check file path and export statement
- Make sure you're using `export default ComponentName`

### Issue: Styling looks wrong
- **Solution**: Check that you're importing components from `src/components/ui/`
- Verify Tailwind classes are correct

## Next Steps

Once you have the basic page working:

1. **Add a table** for patient list (use `@tanstack/react-table`)
2. **Add forms** for adding/editing patients (use `react-hook-form`)
3. **Add charts** for patient statistics (use ApexCharts)
4. **Add modals** for patient details (use `src/components/ui/dialog`)
5. **Connect to API** (replace mock data with real API calls)

## Quick Copy-Paste Checklist

- [ ] Created `src/views/apps/medical/Patients.tsx`
- [ ] Added import to `Router.tsx`
- [ ] Added route to `Router.tsx`
- [ ] Added menu item to `Sidebaritems.ts`
- [ ] Added menu item to `MenuData.ts`
- [ ] Tested the page in browser
- [ ] Verified sidebar menu appears

---

**That's it!** You now have a new medical page integrated into your dashboard. 🎉
