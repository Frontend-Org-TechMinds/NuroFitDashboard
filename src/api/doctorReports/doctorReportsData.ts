import type { DoctorReport, DoctorReportsApiResponse } from 'src/types/doctorReport';

const ts = () => new Date().toISOString();

export const mockDoctorReports: DoctorReport[] = [
  {
    id: 'rep-1',
    patientId: 'pat-1',
    doctorId: 'doc-1',
    reportType: 'initial',
    diagnosis: 'Initial assessment notes.',
    treatmentReport: 'Recommended gym and physical sessions.',
    sessions: [
      { type: 'gym', count: 10, durationMinutes: 60 },
      { type: 'physical', count: 5, durationMinutes: 45 },
    ],
    notifyScheduleCoordinator: true,
    createdAt: ts(),
  },
];

export const mockDoctorReportsRes: DoctorReportsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockDoctorReports,
};
