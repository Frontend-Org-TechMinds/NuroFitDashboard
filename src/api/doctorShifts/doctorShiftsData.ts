import type { DoctorShift, DoctorShiftsApiResponse } from 'src/types/doctorShifts';

const ts = () => new Date().toISOString();

export const mockDoctorShifts: DoctorShift[] = [
  {
    id: 'shift-1',
    doctorId: 'doc-ns-1',
    date: '2025-02-15',
    shiftCount: 2,
    valuePerShift: 500,
    total: 1000,
    notes: 'Emergency cover',
    createdAt: ts(),
  },
  {
    id: 'shift-2',
    doctorId: 'doc-ns-2',
    date: '2025-02-15',
    shiftCount: 1,
    valuePerShift: 500,
    total: 500,
    createdAt: ts(),
  },
  {
    id: 'shift-3',
    doctorId: 'doc-ns-1',
    date: '2025-02-14',
    shiftCount: 1,
    valuePerShift: 500,
    total: 500,
    createdAt: ts(),
  },
];

export const mockDoctorShiftsRes: DoctorShiftsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockDoctorShifts,
};
