import type { Complaint, ComplaintsApiResponse } from 'src/types/complaint';

const nowIso = () => new Date().toISOString();

function mk(
  id: string,
  source: Complaint['source'],
  authorName: string,
  subject: string,
  description: string,
  status: Complaint['status'],
  priority?: Complaint['priority']
): Complaint {
  const t = nowIso();
  return {
    id,
    source,
    authorName,
    subject,
    description,
    status,
    priority,
    createdAt: t,
    updatedAt: t,
  };
}

/** Mock complaints for development / fallback when API is unavailable */
export const mockComplaints: Complaint[] = [
  mk(
    'comp-1',
    'patient',
    'Ahmed M.',
    'Waiting time too long',
    'Had to wait over 45 minutes for my session.',
    'open',
    'medium'
  ),
  mk(
    'comp-2',
    'staff',
    'Reception Team',
    'AC not working in lobby',
    'Lobby AC has been out since morning.',
    'in_progress',
    'high'
  ),
  mk(
    'comp-3',
    'doctor',
    'Dr. Sara K.',
    'Equipment maintenance',
    'Hydrotherapy pump needs servicing.',
    'resolved',
    'high'
  ),
];

export const mockComplaintsRes: ComplaintsApiResponse = {
  status: 200,
  msg: 'success',
  data: mockComplaints,
};
