# API Fetching Guide - Best Practices for This Dashboard

## 🎯 Overview

This dashboard uses **SWR (stale-while-revalidate)** as the primary data fetching library. SWR is a React Hooks library for data fetching that provides:
- ✅ Automatic caching
- ✅ Revalidation on focus
- ✅ Error handling
- ✅ Loading states
- ✅ Optimistic updates
- ✅ Request deduplication

---

## 📚 Table of Contents

1. [Current Setup](#current-setup)
2. [SWR Basics](#swr-basics)
3. [Fetcher Functions](#fetcher-functions)
4. [Fetching Data (GET)](#fetching-data-get)
5. [Creating Data (POST)](#creating-data-post)
6. [Updating Data (PUT/PATCH)](#updating-data-putpatch)
7. [Deleting Data (DELETE)](#deleting-data-delete)
8. [Best Practices](#best-practices)
9. [Medical Project Examples](#medical-project-examples)
10. [Advanced Patterns](#advanced-patterns)

---

## 🔧 Current Setup

### Fetcher Functions (`src/api/globalFetcher.ts`)

The dashboard already has fetcher functions for all HTTP methods:

```typescript
// GET request
const getFetcher = (url: any) =>
  fetch(url).then((res) => {    
    if (!res.ok) {
      throw new Error('Failed to fetch the data');
    }
    return res.json();
  });

// POST request
const postFetcher = (url: string, arg: any) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(arg),
  }).then((res) => {
    if (!res.ok) {
      throw new Error('Failed to post data');
    }
    return res.json();
  });

// PUT, PATCH, DELETE are also available
```

**Import them like this:**
```typescript
import { getFetcher, postFetcher, putFetcher, deleteFetcher, patchFetcher } from 'src/api/globalFetcher';
```

---

## 📖 SWR Basics

### Basic Usage Pattern

```typescript
import useSWR from 'swr';
import { getFetcher } from 'src/api/globalFetcher';

const { data, error, isLoading, mutate } = useSWR('/api/endpoint', getFetcher);
```

### SWR Returns:
- `data`: The fetched data
- `error`: Error object if request failed
- `isLoading`: Loading state (true while fetching)
- `mutate`: Function to manually revalidate/update data

---

## 🔍 Fetching Data (GET)

### Pattern 1: Simple Component Fetch

```typescript
import { useState, useEffect } from 'react';
import useSWR from 'swr';
import { getFetcher } from 'src/api/globalFetcher';
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';

const PatientsList = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch patients
  const { data, error: swrError, isLoading } = useSWR('/api/medical/patients', getFetcher);

  useEffect(() => {
    if (data) {
      setPatients(data.data); // Assuming API returns { data: [...] }
      setLoading(false);
    } else if (swrError) {
      setError(swrError);
      setLoading(false);
    } else {
      setLoading(isLoading);
    }
  }, [data, swrError, isLoading]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Patients</CardTitle>
      </CardHeader>
      <CardContent>
        {patients.map(patient => (
          <div key={patient.id}>{patient.name}</div>
        ))}
      </CardContent>
    </Card>
  );
};
```

### Pattern 2: Using Context (Recommended for Shared Data)

```typescript
// src/context/MedicalContext/index.tsx
import { createContext, useState, useEffect, ReactNode } from 'react';
import useSWR from 'swr';
import { getFetcher } from 'src/api/globalFetcher';

interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
}

interface MedicalContextType {
  patients: Patient[];
  loading: boolean;
  error: any;
  refetchPatients: () => void;
}

export const MedicalContext = createContext<MedicalContextType>({} as MedicalContextType);

export const MedicalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  // Fetch patients using SWR
  const { data, error: swrError, isLoading, mutate } = useSWR('/api/medical/patients', getFetcher);

  useEffect(() => {
    if (data) {
      setPatients(data.data);
      setLoading(false);
    } else if (swrError) {
      setError(swrError);
      setLoading(false);
    } else {
      setLoading(isLoading);
    }
  }, [data, swrError, isLoading]);

  const refetchPatients = () => {
    mutate(); // Revalidate the data
  };

  return (
    <MedicalContext.Provider value={{ patients, loading, error, refetchPatients }}>
      {children}
    </MedicalContext.Provider>
  );
};
```

### Pattern 3: Conditional Fetching

```typescript
// Only fetch when patientId exists
const { data, error, isLoading } = useSWR(
  patientId ? `/api/medical/patients/${patientId}` : null,
  getFetcher
);
```

---

## ➕ Creating Data (POST)

### Using mutate() for Optimistic Updates

```typescript
import { useState } from 'react';
import useSWR from 'swr';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';

const AddPatient = () => {
  const [name, setName] = useState('');
  const { mutate } = useSWR('/api/medical/patients', getFetcher);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Optimistic update: mutate immediately
      await mutate(
        postFetcher('/api/medical/patients', { name }),
        {
          // Optimistic data
          optimisticData: (current: any) => ({
            data: [...(current?.data || []), { id: Date.now(), name }]
          }),
          // Revalidate after mutation
          revalidate: true
        }
      );
      
      setName('');
    } catch (error) {
      console.error('Failed to add patient:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add Patient</button>
    </form>
  );
};
```

### Using Context Pattern (Recommended)

```typescript
// In your context file
const addPatient = async (newPatient: Patient) => {
  try {
    await mutate(postFetcher('/api/medical/patients', newPatient));
  } catch (error) {
    console.error('Error adding patient:', error);
    throw error;
  }
};
```

---

## ✏️ Updating Data (PUT/PATCH)

### Update Pattern

```typescript
import { putFetcher, patchFetcher } from 'src/api/globalFetcher';

// Update entire patient (PUT)
const updatePatient = async (id: number, patientData: Patient) => {
  try {
    await mutate(putFetcher(`/api/medical/patients/${id}`, patientData));
  } catch (error) {
    console.error('Error updating patient:', error);
  }
};

// Partial update (PATCH)
const updatePatientCondition = async (id: number, condition: string) => {
  try {
    await mutate(patchFetcher(`/api/medical/patients/${id}`, { condition }));
  } catch (error) {
    console.error('Error updating condition:', error);
  }
};
```

---

## 🗑️ Deleting Data (DELETE)

### Delete Pattern

```typescript
import { deleteFetcher } from 'src/api/globalFetcher';

const deletePatient = async (id: number) => {
  try {
    await mutate(deleteFetcher('/api/medical/patients', { id }));
  } catch (error) {
    console.error('Error deleting patient:', error);
  }
};
```

---

## ✅ Best Practices

### 1. **Use Context for Shared Data**

✅ **DO**: Create a context for data used across multiple components
```typescript
// MedicalContext.tsx
const { data } = useSWR('/api/medical/patients', getFetcher);
```

❌ **DON'T**: Fetch the same data in multiple components
```typescript
// Component1.tsx - DON'T DO THIS
const { data } = useSWR('/api/medical/patients', getFetcher);

// Component2.tsx - DON'T DO THIS (duplicate request)
const { data } = useSWR('/api/medical/patients', getFetcher);
```

### 2. **Handle Loading and Error States**

```typescript
const { data, error, isLoading } = useSWR('/api/medical/patients', getFetcher);

if (isLoading) return <Spinner />;
if (error) return <ErrorMessage error={error} />;
if (!data) return null;

// Render your component
```

### 3. **Use TypeScript Types**

```typescript
interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
}

const { data } = useSWR<{ data: Patient[] }>('/api/medical/patients', getFetcher);
```

### 4. **Configure SWR Options**

```typescript
const { data } = useSWR('/api/medical/patients', getFetcher, {
  revalidateOnFocus: true,      // Revalidate when window gets focused
  revalidateOnReconnect: true,   // Revalidate when network reconnects
  refreshInterval: 0,            // Polling interval (0 = disabled)
  dedupingInterval: 2000,       // Dedupe requests within 2 seconds
  onError: (error) => {
    console.error('SWR Error:', error);
  },
});
```

### 5. **Error Handling**

```typescript
const { data, error } = useSWR('/api/medical/patients', getFetcher, {
  onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
    // Don't retry on 404
    if (error.status === 404) return;
    
    // Don't retry more than 3 times
    if (retryCount >= 3) return;
    
    // Retry after 5 seconds
    setTimeout(() => revalidate({ retryCount }), 5000);
  },
});
```

### 6. **Customize Fetcher for Authentication**

If you need to add authentication headers:

```typescript
// src/api/medicalFetcher.ts
const getAuthFetcher = (url: string) => {
  const token = localStorage.getItem('authToken');
  
  return fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  }).then((res) => {
    if (!res.ok) {
      throw new Error('Failed to fetch');
    }
    return res.json();
  });
};
```

---

## 🏥 Medical Project Examples

### Example 1: Patients Management Context

```typescript
// src/context/MedicalContext/PatientsContext.tsx
import { createContext, useState, useEffect, ReactNode } from 'react';
import useSWR from 'swr';
import { getFetcher, postFetcher, putFetcher, deleteFetcher } from 'src/api/globalFetcher';

interface Patient {
  id: number;
  name: string;
  age: number;
  condition: string;
  admissionDate: string;
}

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

  const { data, error: swrError, isLoading, mutate } = useSWR(
    '/api/medical/patients',
    getFetcher
  );

  useEffect(() => {
    if (data) {
      setPatients(data.data || []);
      setLoading(false);
    } else if (swrError) {
      setError(swrError);
      setLoading(false);
    } else {
      setLoading(isLoading);
    }
  }, [data, swrError, isLoading]);

  const addPatient = async (patientData: Omit<Patient, 'id'>) => {
    try {
      await mutate(postFetcher('/api/medical/patients', patientData));
    } catch (err) {
      console.error('Error adding patient:', err);
      throw err;
    }
  };

  const updatePatient = async (id: number, patientData: Partial<Patient>) => {
    try {
      await mutate(putFetcher(`/api/medical/patients/${id}`, patientData));
    } catch (err) {
      console.error('Error updating patient:', err);
      throw err;
    }
  };

  const deletePatient = async (id: number) => {
    try {
      await mutate(deleteFetcher('/api/medical/patients', { id }));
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

### Example 2: Using the Context in a Component

```typescript
// src/views/apps/medical/Patients.tsx
import { useContext } from 'react';
import { PatientsContext } from 'src/context/MedicalContext/PatientsContext';
import { Card, CardContent, CardHeader, CardTitle } from 'src/components/ui/card';
import { Button } from 'src/components/ui/button';

const Patients = () => {
  const { patients, loading, error, deletePatient } = useContext(PatientsContext);

  if (loading) return <div>Loading patients...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="grid grid-cols-12 gap-7">
      {patients.map((patient) => (
        <div key={patient.id} className="md:col-span-4 col-span-12">
          <Card>
            <CardHeader>
              <CardTitle>{patient.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Age: {patient.age}</p>
              <p>Condition: {patient.condition}</p>
              <Button onClick={() => deletePatient(patient.id)} variant="destructive">
                Delete
              </Button>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  );
};

export default Patients;
```

### Example 3: Appointments with Real-time Updates

```typescript
// src/context/MedicalContext/AppointmentsContext.tsx
import useSWR from 'swr';
import { getFetcher, postFetcher } from 'src/api/globalFetcher';

const AppointmentsContext = () => {
  // Poll every 30 seconds for new appointments
  const { data, error, mutate } = useSWR(
    '/api/medical/appointments',
    getFetcher,
    {
      refreshInterval: 30000, // 30 seconds
      revalidateOnFocus: true,
    }
  );

  const createAppointment = async (appointment: any) => {
    await mutate(postFetcher('/api/medical/appointments', appointment));
  };

  return { appointments: data?.data || [], error, createAppointment };
};
```

### Example 4: Patient Details with Related Data

```typescript
// src/views/apps/medical/PatientDetail.tsx
import { useParams } from 'react-router';
import useSWR from 'swr';
import { getFetcher } from 'src/api/globalFetcher';

const PatientDetail = () => {
  const { id } = useParams<{ id: string }>();

  // Fetch patient details
  const { data: patient, isLoading: patientLoading } = useSWR(
    id ? `/api/medical/patients/${id}` : null,
    getFetcher
  );

  // Fetch patient records (only when patient exists)
  const { data: records, isLoading: recordsLoading } = useSWR(
    id ? `/api/medical/patients/${id}/records` : null,
    getFetcher
  );

  // Fetch prescriptions
  const { data: prescriptions, isLoading: prescriptionsLoading } = useSWR(
    id ? `/api/medical/patients/${id}/prescriptions` : null,
    getFetcher
  );

  if (patientLoading) return <div>Loading...</div>;

  return (
    <div>
      <h1>{patient?.data.name}</h1>
      {/* Render patient details */}
    </div>
  );
};
```

---

## 🚀 Advanced Patterns

### 1. **SWR with React Hook Form**

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { postFetcher } from 'src/api/globalFetcher';
import useSWR from 'swr';

const schema = z.object({
  name: z.string().min(1),
  age: z.number().min(1),
  condition: z.string().min(1),
});

const PatientForm = () => {
  const { mutate } = useSWR('/api/medical/patients', null);
  const form = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    try {
      await mutate(postFetcher('/api/medical/patients', data));
      form.reset();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Form fields */}
    </form>
  );
};
```

### 2. **SWR with Pagination**

```typescript
const usePatients = (page: number, limit: number = 10) => {
  const { data, error, isLoading } = useSWR(
    `/api/medical/patients?page=${page}&limit=${limit}`,
    getFetcher
  );

  return {
    patients: data?.data || [],
    total: data?.total || 0,
    error,
    isLoading,
  };
};
```

### 3. **SWR with Search**

```typescript
const useSearchPatients = (searchTerm: string) => {
  const { data, error, isLoading } = useSWR(
    searchTerm ? `/api/medical/patients/search?q=${searchTerm}` : null,
    getFetcher
  );

  return {
    patients: data?.data || [],
    error,
    isLoading,
  };
};
```

### 4. **Multiple SWR Hooks**

```typescript
const MedicalDashboard = () => {
  // Fetch multiple endpoints in parallel
  const { data: patients } = useSWR('/api/medical/patients', getFetcher);
  const { data: appointments } = useSWR('/api/medical/appointments', getFetcher);
  const { data: doctors } = useSWR('/api/medical/doctors', getFetcher);

  return (
    <div>
      {/* Render dashboard */}
    </div>
  );
};
```

---

## 🔐 Authentication & Headers

### Custom Fetcher with Auth

```typescript
// src/api/authFetcher.ts
const getAuthFetcher = (url: string) => {
  const token = localStorage.getItem('authToken');
  
  return fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  }).then(async (res) => {
    if (res.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('authToken');
      window.location.href = '/auth/login';
      throw new Error('Unauthorized');
    }
    
    if (!res.ok) {
      throw new Error('Failed to fetch');
    }
    
    return res.json();
  });
};

// Use it
const { data } = useSWR('/api/medical/patients', getAuthFetcher);
```

---

## 📝 Summary

### ✅ **Recommended Approach:**

1. **Use SWR** for all data fetching (already set up)
2. **Create Context Providers** for shared data
3. **Use existing fetcher functions** from `globalFetcher.ts`
4. **Handle loading and error states** properly
5. **Use TypeScript** for type safety
6. **Leverage mutate()** for optimistic updates

### 🎯 **Quick Checklist:**

- [ ] Import SWR: `import useSWR from 'swr'`
- [ ] Import fetchers: `import { getFetcher, postFetcher } from 'src/api/globalFetcher'`
- [ ] Use Context for shared data
- [ ] Handle loading/error states
- [ ] Use TypeScript interfaces
- [ ] Test your API endpoints

---

## 📚 Additional Resources

- **SWR Documentation**: https://swr.vercel.app/
- **React Context**: https://react.dev/reference/react/createContext
- **Fetch API**: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

---

**Happy Coding! 🎉**

For your medical project, start by creating contexts for Patients, Appointments, and Prescriptions using the patterns above!
