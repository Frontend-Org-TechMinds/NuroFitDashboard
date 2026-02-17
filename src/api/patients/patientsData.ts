import type { Patient, PatientsApiResponse } from 'src/types/patient';

const nowIso = () => new Date().toISOString();

function mk(
  id: string,
  type: Patient['type'],
  name: string,
  age: number,
  phone: string,
  balance: number,
  status: Patient['status'],
  referralSource?: string,
  firstAssessmentAt?: string,
  companionPhone?: string
): Patient {
  const t = nowIso();
  return {
    id,
    type,
    name,
    age,
    phone,
    balance,
    status,
    referralSource,
    firstAssessmentAt,
    companionPhone,
    createdAt: t,
    updatedAt: t,
  };
}

/** Mock patients for development / fallback when API is unavailable */
export const mockPatients: Patient[] = [
  mk('pat-1', 'external', 'Ahmed Hassan', 35, '+20 100 123 4567', 500, 'in_treatment', 'Doctor referral', '2025-01-10T09:00:00Z', '+20 101 111 2222'),
  mk('pat-2', 'external', 'Sara Mohamed', 28, '+20 102 234 5678', -200, 'in_treatment', 'Self', '2025-01-15T10:30:00Z'),
  mk('pat-3', 'external', 'Omar Ali', 45, '+20 103 345 6789', 0, 'completed', 'Clinic'),
];

export const mockPatientsRes: PatientsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockPatients,
};
