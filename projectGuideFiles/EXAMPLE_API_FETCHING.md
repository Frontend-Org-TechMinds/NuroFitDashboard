# Practical Example: API Fetching for Medical Patients Page

This guide shows you **exactly** how to implement API fetching for a medical patients page using SWR.

## Step-by-Step Implementation

### Step 1: Create the Fetcher (if custom auth needed)

If you need custom authentication, create: `src/api/medicalFetcher.ts`

```typescript
// src/api/medicalFetcher.ts
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const getAuthHeaders = () => {
  const token = localStorage.getItem('authToken');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
};

export const getMedicalFetcher = (url: string) => {
  return fetch(`${BASE_URL}${url}`, {
    headers: getAuthHeaders(),
  }).then((res) => {
    if (!res.ok) {
      throw new Error('Failed to fetch data');
    }
    return res.json();
  });
};

export const postMedicalFetcher = (url: string, data: any) => {
  return fetch(`${BASE_URL}${url}`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  }).then((res) => {
    if (!res.ok) {
      throw new Error('Failed to create data');
    }
    return res.json();
  });
};

export const putMedicalFetcher = (url: string, data: any) => {
  return fetch(`${BASE_URL}${url}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  }).then((res) => {
    if (!res.ok) {
      throw new Error('Failed to update data');
    }
    return res.json();
  });
};

export const deleteMedicalFetcher = (url: string, data: any) => {
  return fetch(`${BASE_URL}${url}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  }).then((res) => {
    if (!res.ok) {
      throw new Error('Failed to delete data');
    }
    return res.json();
  });
};
```

**OR** use the existing `globalFetcher.ts` if no custom auth needed:

```typescript
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';
```

---

### Step 2: Create Patient Types

Create: `src/types/medical/patient.ts`

```typescript
export interface Patient {
  id: number;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  condition: string;
  admissionDate: string;
  doctorId: number;
  roomNumber?: string;
  status: 'active' | 'discharged' | 'critical';
}

export interface PatientResponse {
  data: Patient[];
  total: number;
  page: number;
  limit: number;
}
```

---

### Step 3: Create Patients Context

Create: `src/context/MedicalContext/PatientsContext.tsx`

```typescript
import { createContext, useState, useEffect, ReactNode } from 'react';
import useSWR from 'swr';
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';
import { Patient } from 'src/types/medical/patient';

interface PatientsContextType {
  patients: Patient[];
  loading: boolean;
  error: any;
  addPatient: (patient: Omit<Patient, 'id'>) => Promise<void>;
  updatePatient: (id: number, patient: Partial<Patient>) => Promise<void>;
  deletePatient: (id: number) => Promise<void>;
  refetch: () => void;
}

export const PatientsContext = createContext<PatientsContextType>({} as PatientsContextType);

export const PatientsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  // Fetch patients using SWR
  const { data, error: swrError, isLoading, mutate } = useSWR(
    '/api/medical/patients',
    getFetcher,
    {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
    }
  );

  useEffect(() => {
    if (data) {
      setPatients(data.data || []);
      setLoading(false);
      setError(null);
    } else if (swrError) {
      setError(swrError);
      setLoading(false);
    } else {
      setLoading(isLoading);
    }
  }, [data, swrError, isLoading]);

  const addPatient = async (patientData: Omit<Patient, 'id'>) => {
    try {
      await mutate(postFetcher('/api/medical/patients', patientData), {
        optimisticData: (current: any) => ({
          data: [
            ...(current?.data || []),
            { ...patientData, id: Date.now() } // Temporary ID
          ]
        }),
        revalidate: true,
      });
    } catch (err) {
      console.error('Error adding patient:', err);
      throw err;
    }
  };

  const updatePatient = async (id: number, patientData: Partial<Patient>) => {
    try {
      await mutate(putFetcher(`/api/medical/patients/${id}`, patientData), {
        revalidate: true,
      });
    } catch (err) {
      console.error('Error updating patient:', err);
      throw err;
    }
  };

  const deletePatient = async (id: number) => {
    try {
      await mutate(deleteFetcher('/api/medical/patients', { id }), {
        optimisticData: (current: any) => ({
          data: (current?.data || []).filter((p: Patient) => p.id !== id)
        }),
        revalidate: true,
      });
    } catch (err) {
      console.error('Error deleting patient:', err);
      throw err;
    }
  };

  const refetch = () => {
    mutate();
  };

  return (
    <PatientsContext.Provider
      value={{
        patients,
        loading,
        error,
        addPatient,
        updatePatient,
        deletePatient,
        refetch,
      }}
    >
      {children}
    </PatientsContext.Provider>
  );
};
```

---

### Step 4: Wrap App with Provider

Update: `src/main.tsx` or `src/App.tsx`

```typescript
import { PatientsProvider } from 'src/context/MedicalContext/PatientsContext';

// Wrap your app
<PatientsProvider>
  <App />
</PatientsProvider>
```

---

### Step 5: Create Patients Page Component

Create: `src/views/apps/medical/Patients.tsx`

```typescript
import { useContext, useState } from 'react';
import BreadcrumbComp from 'src/layouts/full/shared/breadcrumb/BreadcrumbComp';
import { PatientsContext } from 'src/context/MedicalContext/PatientsContext';
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Badge } from 'src/components/ui/badge';
import { Icon } from '@iconify/react';
import { Spinner } from 'src/views/spinner/Spinner';

const BCrumb = [
  { to: '/', title: 'Home' },
  { title: 'Medical' },
  { title: 'Patients' },
];

const Patients = () => {
  const { patients, loading, error, deletePatient, refetch } = useContext(PatientsContext);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter patients based on search
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'critical': return 'bg-red-500';
      case 'discharged': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <>
        <BreadcrumbComp title="Patients Management" items={BCrumb} />
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <BreadcrumbComp title="Patients Management" items={BCrumb} />
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-red-500">
              <p>Error loading patients: {error.message}</p>
              <Button onClick={refetch} className="mt-4">
                Retry
              </Button>
            </div>
          </CardContent>
        </Card>
      </>
    );
  }

  return (
    <>
      <BreadcrumbComp title="Patients Management" items={BCrumb} />
      
      <div className="grid grid-cols-12 gap-7">
        {/* Search Bar */}
        <div className="col-span-12">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Patients ({filteredPatients.length})</CardTitle>
                <Button>
                  <Icon icon="solar:add-circle-line-duotone" className="w-5 h-5 mr-2" />
                  Add Patient
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Input
                placeholder="Search patients by name or condition..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-md"
              />
            </CardContent>
          </Card>
        </div>

        {/* Patients Grid */}
        {filteredPatients.length === 0 ? (
          <div className="col-span-12">
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">No patients found</p>
              </CardContent>
            </Card>
          </div>
        ) : (
          filteredPatients.map((patient) => (
            <div key={patient.id} className="md:col-span-4 col-span-12">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{patient.name}</CardTitle>
                    <Badge className={getStatusColor(patient.status)}>
                      {patient.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm">
                      <span className="font-semibold">Age:</span> {patient.age}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">Gender:</span> {patient.gender}
                    </p>
                    <p className="text-sm">
                      <span className="font-semibold">Condition:</span> {patient.condition}
                    </p>
                    {patient.roomNumber && (
                      <p className="text-sm">
                        <span className="font-semibold">Room:</span> {patient.roomNumber}
                      </p>
                    )}
                    <p className="text-sm text-muted-foreground">
                      Admitted: {new Date(patient.admissionDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" className="flex-1">
                      View Details
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => deletePatient(patient.id)}
                    >
                      <Icon icon="solar:trash-bin-minimalistic-line-duotone" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Patients;
```

---

### Step 6: Create Add Patient Form Component

Create: `src/components/medical/AddPatientForm.tsx`

```typescript
import { useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PatientsContext } from 'src/context/MedicalContext/PatientsContext';
import { Button } from 'src/components/ui/button';
import { Input } from 'src/components/ui/input';
import { Label } from 'src/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from 'src/components/ui/dialog';
import { Icon } from '@iconify/react';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  age: z.number().min(1).max(150),
  gender: z.enum(['male', 'female', 'other']),
  condition: z.string().min(1, 'Condition is required'),
  roomNumber: z.string().optional(),
  status: z.enum(['active', 'discharged', 'critical']),
});

type FormData = z.infer<typeof schema>;

export const AddPatientForm = () => {
  const [open, setOpen] = useState(false);
  const { addPatient } = useContext(PatientsContext);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      status: 'active',
      gender: 'male',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      await addPatient({
        ...data,
        admissionDate: new Date().toISOString(),
        doctorId: 1, // Get from auth context
      });
      form.reset();
      setOpen(false);
    } catch (error) {
      console.error('Failed to add patient:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Icon icon="solar:add-circle-line-duotone" className="w-5 h-5 mr-2" />
          Add Patient
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Patient</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Name</Label>
            <Input {...form.register('name')} />
            {form.formState.errors.name && (
              <p className="text-red-500 text-sm">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <Label>Age</Label>
            <Input
              type="number"
              {...form.register('age', { valueAsNumber: true })}
            />
            {form.formState.errors.age && (
              <p className="text-red-500 text-sm">{form.formState.errors.age.message}</p>
            )}
          </div>

          <div>
            <Label>Gender</Label>
            <select {...form.register('gender')} className="w-full p-2 border rounded">
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <Label>Condition</Label>
            <Input {...form.register('condition')} />
            {form.formState.errors.condition && (
              <p className="text-red-500 text-sm">{form.formState.errors.condition.message}</p>
            )}
          </div>

          <div>
            <Label>Room Number (Optional)</Label>
            <Input {...form.register('roomNumber')} />
          </div>

          <div>
            <Label>Status</Label>
            <select {...form.register('status')} className="w-full p-2 border rounded">
              <option value="active">Active</option>
              <option value="critical">Critical</option>
              <option value="discharged">Discharged</option>
            </select>
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={isSubmitting} className="flex-1">
              {isSubmitting ? 'Adding...' : 'Add Patient'}
            </Button>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
```

---

### Step 7: Update Patients Page to Use Form

Update: `src/views/apps/medical/Patients.tsx`

```typescript
// Add this import
import { AddPatientForm } from 'src/components/medical/AddPatientForm';

// Replace the Add Patient button with:
<AddPatientForm />
```

---

## 🎯 Complete Flow Summary

1. **SWR fetches data** → `/api/medical/patients`
2. **Data stored in Context** → Available to all components
3. **Components use Context** → No need to fetch again
4. **Mutations update cache** → Optimistic updates
5. **Auto revalidation** → Data stays fresh

---

## ✅ Testing Checklist

- [ ] Patients load on page mount
- [ ] Loading state shows while fetching
- [ ] Error state shows on failure
- [ ] Search filters patients correctly
- [ ] Add patient form works
- [ ] Delete patient works
- [ ] Data refreshes automatically
- [ ] No duplicate API calls

---

## 🐛 Common Issues & Solutions

### Issue: Data not updating after mutation
**Solution**: Make sure `revalidate: true` is set in mutate options

### Issue: Multiple API calls
**Solution**: Use Context instead of fetching in multiple components

### Issue: CORS errors
**Solution**: Configure your backend CORS or use proxy in `vite.config.ts`

### Issue: Authentication errors
**Solution**: Create custom fetcher with auth headers (see Step 1)

---

**That's it!** You now have a fully functional API-integrated patients page! 🎉
