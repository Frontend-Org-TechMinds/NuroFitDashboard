/** Non-staff (e.g. emergency) doctor – used for shifts accounting */
export interface EmergencyDoctor {
  id: string;
  name: string;
  phone: string;
  address?: string;
  idNumber?: string;
  graduationYear?: number;
  createdAt: string;
  updatedAt: string;
}

/** One day's shift record for a non-staff doctor: count and value per shift for daily accounting */
export interface DoctorShift {
  id: string;
  doctorId: string;
  /** Date of the shift (YYYY-MM-DD) */
  date: string;
  /** Number of shifts worked that day */
  shiftCount: number;
  /** Value (e.g. amount in currency) per shift */
  valuePerShift: number;
  /** Total = shiftCount * valuePerShift (can be stored for consistency) */
  total: number;
  notes?: string;
  createdAt: string;
}

export interface EmergencyDoctorsApiResponse {
  status: number;
  msg: string;
  data: EmergencyDoctor[];
}

export interface DoctorShiftsApiResponse {
  status: number;
  msg: string;
  data: DoctorShift[];
}
