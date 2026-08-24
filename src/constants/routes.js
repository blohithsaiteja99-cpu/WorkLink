export const ROUTES = {
  LOGIN: '/login',

  // Admin routes
  ADMIN_DASHBOARD: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_JOBS: '/admin/jobs',
  ADMIN_APPLICATIONS: '/admin/applications',
  ADMIN_COMPLAINTS: '/admin/complaints',
  ADMIN_REPORTS: '/admin/reports',
  ADMIN_SETTINGS: '/admin/settings',

  // Manager routes
  MANAGER_DASHBOARD: '/manager',
  MANAGER_JOBS: '/manager/jobs',
  MANAGER_POST_JOB: '/manager/jobs/new',
  MANAGER_WORKERS: '/manager/workers',
  MANAGER_APPLICATIONS: '/manager/applications',
  MANAGER_EMERGENCY: '/manager/emergency',
  MANAGER_NOTIFICATIONS: '/manager/notifications',
  MANAGER_MESSAGES: '/manager/messages',
  MANAGER_PROFILE: '/manager/profile',
  MANAGER_COMPANY: '/manager/company',
  MANAGER_SETTINGS: '/manager/settings',

  // Worker routes
  WORKER_DASHBOARD: '/worker',
  WORKER_FIND_JOBS: '/worker/jobs',
  WORKER_APPLICATIONS: '/worker/applications',
  WORKER_UPCOMING: '/worker/upcoming',
  WORKER_NOTIFICATIONS: '/worker/notifications',
  WORKER_MESSAGES: '/worker/messages',
  WORKER_PROFILE: '/worker/profile',
  WORKER_HISTORY: '/worker/history',
  WORKER_SETTINGS: '/worker/settings',
};

export const ROLE_HOME = {
  ADMIN: ROUTES.ADMIN_DASHBOARD,
  MANAGER: ROUTES.MANAGER_DASHBOARD,
  WORKER: ROUTES.WORKER_DASHBOARD,
};
