import type { EmergencyDoctor, EmergencyDoctorsApiResponse } from 'src/types/doctorShifts';

const ts = (d: Date) => d.toISOString();

export const mockEmergencyDoctors: EmergencyDoctor[] = [
  {
    id: 'doc-ns-1',
    name: 'Dr. Omar Khalil',
    phone: '+20 100 200 3001',
    address: 'Cairo',
    idNumber: '29901011234567',
    graduationYear: 2015,
    createdAt: ts(new Date()),
    updatedAt: ts(new Date()),
  },
  {
    id: 'doc-ns-2',
    name: 'Dr. Layla Hassan',
    phone: '+20 101 201 3002',
    graduationYear: 2018,
    createdAt: ts(new Date()),
    updatedAt: ts(new Date()),
  },
];

export const mockEmergencyDoctorsRes: EmergencyDoctorsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockEmergencyDoctors,
};
