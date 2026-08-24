export const ROLES = {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  WORKER: 'WORKER',
};

export const APPLICATION_STATUSES = {
  NEW: 'New',
  REVIEWING: 'Reviewing',
  SELECTED: 'Selected',
  REJECTED: 'Rejected',
  AWAITING_CONFIRMATION: 'Awaiting Confirmation',
  CONFIRMED: 'Confirmed',
  CANCELLED: 'Cancelled',
};

export const JOB_STATUSES = {
  DRAFT: 'Draft',
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  URGENT: 'Urgent',
};

export const COMPLAINT_CATEGORIES = [
  'Worker Issue',
  'Manager Issue',
  'Job Issue',
  'Payment Issue',
  'Misconduct',
  'Other',
];

export const PROFESSIONS = [
  'Electrician',
  'Carpenter',
  'Plumber',
  'Painter',
  'Welder',
  'Construction Worker',
  'Event Helper',
  'Driver',
  'Maintenance Worker',
];

export const DEMO_CREDENTIALS = {
  ADMIN: { email: 'admin@worklink.demo', password: 'Admin@123' },
  MANAGER: { email: 'manager@worklink.demo', password: 'Manager@123' },
  WORKER: { email: 'worker@worklink.demo', password: 'Worker@123' },
};
