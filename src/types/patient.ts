/** External (outpatient) vs Internal (inpatient) */
export type PatientType = 'external' | 'internal';

/** In treatment vs treatment completed */
export type PatientStatus = 'in_treatment' | 'completed';

export interface Patient {
  id: string;
  type: PatientType;
  name: string;
  age: number;
  /** Phone with WhatsApp */
  phone: string;
  /** Referral source */
  referralSource?: string;
  /** First assessment date/time (ISO string) */
  firstAssessmentAt?: string;
  /** Companion phone */
  companionPhone?: string;
  /** Balance (can be negative) */
  balance: number;
  status: PatientStatus;
  /** Internal only */
  nationality?: string;
  roomNumber?: string;
  /** Internal: accommodation fees */
  accommodationFees?: number;
  /** Internal: duration */
  duration?: string;
  /** Internal: meal plan ref */
  mealPlan?: string;
  branchId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PatientsApiResponse {
  status: number;
  msg: string;
  data: Patient[];
}
