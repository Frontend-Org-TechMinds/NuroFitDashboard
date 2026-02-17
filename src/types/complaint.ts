/** Who submitted the complaint (patient, staff, doctor) */
export type ComplaintSource = 'patient' | 'staff' | 'doctor';

/** Workflow status */
export type ComplaintStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export type ComplaintPriority = 'low' | 'medium' | 'high';

export interface Complaint {
  id: string;
  /** Role/source of the complainant */
  source: ComplaintSource;
  /** Name or identifier of the person who submitted */
  authorName: string;
  subject: string;
  description: string;
  status: ComplaintStatus;
  priority?: ComplaintPriority;
  /** Optional response or resolution note from management */
  response?: string;
  branchId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ComplaintsApiResponse {
  status: number;
  msg: string;
  data: Complaint[];
}
