import type { ReEvaluationAppointment, ReEvaluationApiResponse } from 'src/types/reEvaluation';

const nowIso = () => new Date().toISOString();

function mk(
  id: string,
  patientId: string,
  patientType: ReEvaluationAppointment['patientType'],
  reEvaluationAt: string,
  status: ReEvaluationAppointment['status'],
  notes?: string
): ReEvaluationAppointment {
  const t = nowIso();
  return {
    id,
    patientId,
    patientType,
    reEvaluationAt,
    status,
    notes,
    createdAt: t,
    updatedAt: t,
  };
}

/** Mock re-evaluation appointments for development / fallback when API is unavailable */
export const mockReEvaluations: ReEvaluationAppointment[] = [
  mk('re-1', 'pat-1', 'external', '2025-02-20T10:00:00Z', 'scheduled', 'First re-check'),
  mk('re-2', 'pat-2', 'external', '2025-02-18T14:30:00Z', 'completed', ''),
  mk('re-3', 'pat-1', 'external', '2025-02-25T09:00:00Z', 'scheduled', ''),
];

export const mockReEvaluationsRes: ReEvaluationApiResponse = {
  status: 200,
  msg: 'success',
  data: mockReEvaluations,
};
