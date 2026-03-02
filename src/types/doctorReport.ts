/**
 * Session types defined by specialist (from PROJECT_CONTENT_GUIDE).
 */
export type SessionType =
  | 'gym'
  | 'hydrotherapy'
  | 'functional'
  | 'physical'
  | 'speech'
  | 'bladder_rehab'
  | 'swallowing'
  | 'other';

/** One session definition: type, count, duration (minutes). */
export interface SessionDefinition {
  type: SessionType;
  count: number;
  durationMinutes: number;
}

/**
 * Doctor report / assessment: diagnosis, treatment report, and prescribed sessions.
 * Used for both initial assessment and re-evaluation.
 */
export interface DoctorReport {
  id: string;
  patientId: string;
  /** Doctor who wrote the report (user id or name). */
  doctorId?: string;
  /** Initial assessment vs re-evaluation */
  reportType: 'initial' | 're_evaluation';
  /** Re-evaluation appointment id when reportType is re_evaluation */
  reEvaluationId?: string;
  diagnosis: string;
  treatmentReport: string;
  sessions: SessionDefinition[];
  /** When sessions are defined, schedule coordinator is notified (same day). */
  notifyScheduleCoordinator?: boolean;
  branchId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface DoctorReportsApiResponse {
  status: number;
  msg: string;
  data: DoctorReport[];
}
