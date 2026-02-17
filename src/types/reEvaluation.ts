/** Internal vs external patient (for re-evaluation) */
export type ReEvaluationPatientType = 'internal' | 'external';

export type ReEvaluationStatus = 'scheduled' | 'completed' | 'cancelled';

export interface ReEvaluationAppointment {
  id: string;
  patientId: string;
  /** Internal or external */
  patientType: ReEvaluationPatientType;
  /** Re-evaluation date/time (ISO string) */
  reEvaluationAt: string;
  status: ReEvaluationStatus;
  notes?: string;
  branchId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ReEvaluationApiResponse {
  status: number;
  msg: string;
  data: ReEvaluationAppointment[];
}
