import { ROLES, APPLICATION_STATUSES, JOB_STATUSES } from '../constants/roles.js';

/* ── Workers ─────────────────────────────────── */
export const workers = [
  { id: 1, name: 'Arjun Kumar', profession: 'Electrician', rating: 4.9, tasks: 86, distance: 2.1, availability: 'Available', skills: ['Wiring', 'Maintenance', 'Event Electrical'], experience: '5 years', location: 'Bhimavaram', phone: '+91 98765 43210', email: 'arjun@worklink.demo', attendance: 98, onTime: 96, avatar: 'AK' },
  { id: 2, name: 'Ramesh Babu', profession: 'Electrician', rating: 4.7, tasks: 64, distance: 3.8, availability: 'Available', skills: ['Industrial Wiring', 'Wiring'], experience: '4 years', location: 'Bhimavaram', phone: '+91 98765 43211', email: 'ramesh@worklink.demo', attendance: 95, onTime: 92, avatar: 'RB' },
  { id: 3, name: 'Suresh Rao', profession: 'Electrician', rating: 4.5, tasks: 42, distance: 5.2, availability: 'Busy', skills: ['Events', 'Lighting'], experience: '3 years', location: 'Tanuku', phone: '+91 98765 43212', email: 'suresh@worklink.demo', attendance: 90, onTime: 88, avatar: 'SR' },
  { id: 4, name: 'Naveen Kumar', profession: 'Carpenter', rating: 4.8, tasks: 73, distance: 1.6, availability: 'Available', skills: ['Furniture', 'Woodwork', 'Interior'], experience: '6 years', location: 'Bhimavaram', phone: '+91 98765 43213', email: 'naveen@worklink.demo', attendance: 97, onTime: 95, avatar: 'NK' },
  { id: 5, name: 'Vamsi Krishna', profession: 'Event Helper', rating: 4.3, tasks: 19, distance: 2.9, availability: 'Available', skills: ['Events', 'Loading', 'Setup'], experience: '1 year', location: 'Bhimavaram', phone: '+91 98765 43214', email: 'vamsi@worklink.demo', attendance: 88, onTime: 85, avatar: 'VK' },
  { id: 6, name: 'Prasad Reddy', profession: 'Plumber', rating: 4.6, tasks: 55, distance: 4.1, availability: 'Available', skills: ['Pipe Fitting', 'Drainage', 'Repair'], experience: '4 years', location: 'Tadepalligudem', phone: '+91 98765 43215', email: 'prasad@worklink.demo', attendance: 93, onTime: 91, avatar: 'PR' },
  { id: 7, name: 'Kiran Sai', profession: 'Painter', rating: 4.4, tasks: 38, distance: 6.3, availability: 'Available', skills: ['Interior Painting', 'Exterior', 'Spray'], experience: '3 years', location: 'Vijayawada', phone: '+91 98765 43216', email: 'kiran@worklink.demo', attendance: 91, onTime: 89, avatar: 'KS' },
  { id: 8, name: 'Raju Naidu', profession: 'Welder', rating: 4.7, tasks: 61, distance: 3.2, availability: 'Busy', skills: ['Arc Welding', 'MIG', 'Fabrication'], experience: '5 years', location: 'Bhimavaram', phone: '+91 98765 43217', email: 'raju@worklink.demo', attendance: 96, onTime: 94, avatar: 'RN' },
  { id: 9, name: 'Venkat Rao', profession: 'Construction Worker', rating: 4.2, tasks: 31, distance: 7.5, availability: 'Available', skills: ['Masonry', 'Concrete', 'Foundation'], experience: '4 years', location: 'Rajahmundry', phone: '+91 98765 43218', email: 'venkat@worklink.demo', attendance: 87, onTime: 84, avatar: 'VR' },
  { id: 10, name: 'Satish Kumar', profession: 'Driver', rating: 4.8, tasks: 92, distance: 1.8, availability: 'Available', skills: ['LMV', 'HMV', 'Transport'], experience: '7 years', location: 'Bhimavaram', phone: '+91 98765 43219', email: 'satish@worklink.demo', attendance: 99, onTime: 98, avatar: 'SK' },
  { id: 11, name: 'Manoj Teja', profession: 'Electrician', rating: 4.1, tasks: 15, distance: 2.4, availability: 'Available', skills: ['Wiring', 'Repair'], experience: '1 year', location: 'Bhimavaram', phone: '+91 98765 43220', email: 'manoj@worklink.demo', attendance: 85, onTime: 82, avatar: 'MT' },
  { id: 12, name: 'Harish Varma', profession: 'Maintenance Worker', rating: 4.6, tasks: 48, distance: 3.5, availability: 'Available', skills: ['HVAC', 'Plumbing', 'Electrical'], experience: '4 years', location: 'Tanuku', phone: '+91 98765 43221', email: 'harish@worklink.demo', attendance: 94, onTime: 92, avatar: 'HV' },
];

/* ── Jobs ─────────────────────────────────────── */
export const jobs = [
  { id: 1, title: 'Electrician Required', profession: 'Electrician', company: 'Ravi Events', companyId: 1, location: 'Bhimavaram', pay: 1000, date: 'Aug 25, 2026', startTime: '9:00 AM', endTime: '5:00 PM', required: 10, applicants: 24, type: 'Daily', urgent: false, status: JOB_STATUSES.OPEN, skills: ['Wiring', 'Events'], description: 'Need experienced electricians for event venue wiring and lighting setup. Must have experience with temporary electrical installations.' },
  { id: 2, title: 'Carpenter Needed', profession: 'Carpenter', company: 'BuildPro Works', companyId: 2, location: 'Bhimavaram', pay: 900, date: 'Aug 26, 2026', startTime: '8:00 AM', endTime: '4:00 PM', required: 5, applicants: 12, type: 'Daily', urgent: false, status: JOB_STATUSES.OPEN, skills: ['Furniture', 'Woodwork'], description: 'Skilled carpenters needed for furniture assembly and wooden structure installation at a new office.' },
  { id: 3, title: 'Emergency Electrician', profession: 'Electrician', company: 'Ravi Events', companyId: 1, location: 'Bhimavaram', pay: 1200, date: 'Aug 25, 2026', startTime: '9:00 AM', endTime: '5:00 PM', required: 2, applicants: 7, type: 'Emergency', urgent: true, status: JOB_STATUSES.URGENT, skills: ['Wiring', 'Emergency'], description: 'Urgent replacement needed — 2 electricians failed to confirm for tomorrow\'s event. Emergency incentive included.' },
  { id: 4, title: 'Event Helpers Needed', profession: 'Event Helper', company: 'GreenLeaf Events', companyId: 3, location: 'Tanuku', pay: 700, date: 'Aug 27, 2026', startTime: '10:00 AM', endTime: '6:00 PM', required: 15, applicants: 31, type: 'Daily', urgent: false, status: JOB_STATUSES.OPEN, skills: ['Event Support', 'Setup'], description: 'Event helpers needed for wedding venue setup, decoration assistance, and guest coordination.' },
  { id: 5, title: 'Plumber for Office Building', profession: 'Plumber', company: 'BuildPro Works', companyId: 2, location: 'Tadepalligudem', pay: 1100, date: 'Aug 28, 2026', startTime: '8:00 AM', endTime: '5:00 PM', required: 3, applicants: 8, type: 'Daily', urgent: false, status: JOB_STATUSES.OPEN, skills: ['Pipe Fitting', 'Drainage'], description: 'Experienced plumbers required for new office building plumbing installation. Must know modern pipe fitting techniques.' },
  { id: 6, title: 'Painters Required', profession: 'Painter', company: 'Sri Lakshmi Constructions', companyId: 4, location: 'Vijayawada', pay: 850, date: 'Aug 29, 2026', startTime: '7:00 AM', endTime: '4:00 PM', required: 8, applicants: 19, type: 'Daily', urgent: false, status: JOB_STATUSES.OPEN, skills: ['Interior Painting', 'Exterior'], description: 'Painters needed for residential apartment painting project. Both interior and exterior painting work.' },
  { id: 7, title: 'Welder for Fabrication', profession: 'Welder', company: 'Sai Engineering', companyId: 5, location: 'Bhimavaram', pay: 1200, date: 'Aug 30, 2026', startTime: '8:00 AM', endTime: '6:00 PM', required: 4, applicants: 6, type: 'Daily', urgent: false, status: JOB_STATUSES.OPEN, skills: ['Arc Welding', 'Fabrication'], description: 'Experienced welders needed for metal fabrication and structural welding at an industrial workshop.' },
  { id: 8, title: 'Construction Workers', profession: 'Construction Worker', company: 'Sri Lakshmi Constructions', companyId: 4, location: 'Rajahmundry', pay: 750, date: 'Aug 26, 2026', startTime: '7:00 AM', endTime: '5:00 PM', required: 20, applicants: 42, type: 'Daily', urgent: false, status: JOB_STATUSES.OPEN, skills: ['Masonry', 'Concrete'], description: 'Construction workers needed for a large residential project. Experience with masonry and concrete work preferred.' },
];

/* ── Applications ─────────────────────────────── */
export const applications = [
  { id: 1, workerId: 1, worker: 'Arjun Kumar', avatar: 'AK', jobId: 1, job: 'Electrician Required', rating: 4.9, tasks: 86, applied: '2 hrs ago', distance: '2.1 km', status: APPLICATION_STATUSES.SELECTED, match: 98 },
  { id: 2, workerId: 2, worker: 'Ramesh Babu', avatar: 'RB', jobId: 1, job: 'Electrician Required', rating: 4.7, tasks: 64, applied: '3 hrs ago', distance: '3.8 km', status: APPLICATION_STATUSES.REVIEWING, match: 92 },
  { id: 3, workerId: 3, worker: 'Suresh Rao', avatar: 'SR', jobId: 1, job: 'Electrician Required', rating: 4.5, tasks: 42, applied: '4 hrs ago', distance: '5.2 km', status: APPLICATION_STATUSES.REVIEWING, match: 85 },
  { id: 4, workerId: 4, worker: 'Naveen Kumar', avatar: 'NK', jobId: 2, job: 'Carpenter Needed', rating: 4.8, tasks: 73, applied: '1 day ago', distance: '1.6 km', status: APPLICATION_STATUSES.SELECTED, match: 96 },
  { id: 5, workerId: 11, worker: 'Manoj Teja', avatar: 'MT', jobId: 1, job: 'Electrician Required', rating: 4.1, tasks: 15, applied: '5 hrs ago', distance: '2.4 km', status: APPLICATION_STATUSES.NEW, match: 78 },
  { id: 6, workerId: 5, worker: 'Vamsi Krishna', avatar: 'VK', jobId: 4, job: 'Event Helpers Needed', rating: 4.3, tasks: 19, applied: '6 hrs ago', distance: '2.9 km', status: APPLICATION_STATUSES.NEW, match: 88 },
  { id: 7, workerId: 6, worker: 'Prasad Reddy', avatar: 'PR', jobId: 5, job: 'Plumber for Office Building', rating: 4.6, tasks: 55, applied: '8 hrs ago', distance: '4.1 km', status: APPLICATION_STATUSES.AWAITING_CONFIRMATION, match: 91 },
  { id: 8, workerId: 12, worker: 'Harish Varma', avatar: 'HV', jobId: 1, job: 'Electrician Required', rating: 4.6, tasks: 48, applied: '3 hrs ago', distance: '3.5 km', status: APPLICATION_STATUSES.REVIEWING, match: 89 },
];

/* ── Companies ────────────────────────────────── */
export const companies = [
  { id: 1, name: 'Ravi Events & Management', industry: 'Events & Hospitality', location: 'Bhimavaram, Andhra Pradesh', size: '11–50 employees', contactEmail: 'contact@ravievents.demo', phone: '+91 98765 11111', description: 'Event management company hiring reliable skilled workers for events, maintenance and venue operations.', jobsPosted: 28, workersHired: 312, rating: 4.8, completionRate: 96, logo: 'RE' },
  { id: 2, name: 'BuildPro Works', industry: 'Construction & Infrastructure', location: 'Bhimavaram, Andhra Pradesh', size: '51–200 employees', contactEmail: 'info@buildpro.demo', phone: '+91 98765 22222', description: 'Leading construction and infrastructure company providing quality building solutions.', jobsPosted: 45, workersHired: 520, rating: 4.6, completionRate: 94, logo: 'BP' },
  { id: 3, name: 'GreenLeaf Events', industry: 'Events & Hospitality', location: 'Tanuku, Andhra Pradesh', size: '5–10 employees', contactEmail: 'hello@greenleaf.demo', phone: '+91 98765 33333', description: 'Boutique event planning company specializing in weddings and corporate events.', jobsPosted: 12, workersHired: 89, rating: 4.5, completionRate: 92, logo: 'GL' },
  { id: 4, name: 'Sri Lakshmi Constructions', industry: 'Construction', location: 'Vijayawada, Andhra Pradesh', size: '51–200 employees', contactEmail: 'contact@srilakshmi.demo', phone: '+91 98765 44444', description: 'Established construction company known for residential and commercial building projects.', jobsPosted: 38, workersHired: 445, rating: 4.7, completionRate: 95, logo: 'SL' },
  { id: 5, name: 'Sai Engineering', industry: 'Manufacturing & Engineering', location: 'Bhimavaram, Andhra Pradesh', size: '11–50 employees', contactEmail: 'info@saieng.demo', phone: '+91 98765 55555', description: 'Engineering workshop providing welding, fabrication and metalwork services.', jobsPosted: 15, workersHired: 120, rating: 4.4, completionRate: 93, logo: 'SE' },
];

/* ── Notifications ────────────────────────────── */
export const notifications = [
  { id: 1, type: 'emergency', icon: 'alert-triangle', title: '2 workers have not confirmed', text: 'Electrician Required · Confirmation deadline is 8:00 AM tomorrow', time: '10 min ago', read: false },
  { id: 2, type: 'confirmation', icon: 'check-circle', title: 'Arjun Kumar confirmed attendance', text: 'Electrician Required · Tomorrow, 9:00 AM', time: '25 min ago', read: false },
  { id: 3, type: 'application', icon: 'file-text', title: '7 new applications received', text: 'Carpenter Needed · Applications are ready for review', time: '1 hr ago', read: false },
  { id: 4, type: 'rating', icon: 'star', title: 'Work completed — rate worker', text: 'Naveen Kumar completed Carpenter Needed', time: '2 hrs ago', read: true },
  { id: 5, type: 'message', icon: 'message-circle', title: 'New message from Ramesh Babu', text: 'Regarding Electrician Required job', time: '3 hrs ago', read: true },
  { id: 6, type: 'system', icon: 'bell', title: 'Profile verification approved', text: 'Your company profile has been verified by WorkLink', time: '1 day ago', read: true },
];

/* ── Messages ─────────────────────────────────── */
export const conversations = [
  {
    id: 1,
    participant: { name: 'Arjun Kumar', avatar: 'AK', profession: 'Electrician', online: true },
    lastMessage: 'I can confirm for tomorrow.',
    time: '1h',
    unread: 1,
    messages: [
      { id: 1, sender: 'them', text: 'Hi Rajesh, I saw the Electrician Required posting.', time: '2:30 PM' },
      { id: 2, sender: 'me', text: 'Yes, we need 10 electricians for tomorrow. Are you available?', time: '2:32 PM' },
      { id: 3, sender: 'them', text: 'I can confirm for tomorrow. I have experience with event electrical work.', time: '2:35 PM' },
      { id: 4, sender: 'me', text: 'Great. Please reach the venue by 8:45 AM.', time: '2:38 PM' },
      { id: 5, sender: 'them', text: 'Sure, I\'ll be there on time. Thank you!', time: '2:40 PM' },
    ],
  },
  {
    id: 2,
    participant: { name: 'Ramesh Babu', avatar: 'RB', profession: 'Electrician', online: false },
    lastMessage: 'Sounds good, thank you!',
    time: '3h',
    unread: 0,
    messages: [
      { id: 1, sender: 'them', text: 'Hello, I applied for the electrician position.', time: '11:20 AM' },
      { id: 2, sender: 'me', text: 'Thanks for applying. We are reviewing applications now.', time: '11:45 AM' },
      { id: 3, sender: 'them', text: 'Sounds good, thank you!', time: '11:50 AM' },
    ],
  },
  {
    id: 3,
    participant: { name: 'Naveen Kumar', avatar: 'NK', profession: 'Carpenter', online: true },
    lastMessage: 'Completed the work. Please review.',
    time: '5h',
    unread: 0,
    messages: [
      { id: 1, sender: 'them', text: 'The carpentry work is done at the site.', time: '9:00 AM' },
      { id: 2, sender: 'me', text: 'Thank you Naveen. I will inspect and rate the work.', time: '9:15 AM' },
      { id: 3, sender: 'them', text: 'Completed the work. Please review.', time: '9:20 AM' },
    ],
  },
];

/* ── Complaints ───────────────────────────────── */
export const complaints = [
  { id: 1, category: 'Worker Issue', job: 'Electrician Required', description: 'Worker arrived 2 hours late and left early without completing the assigned work.', priority: 'High', status: 'Open', reporter: 'Rajesh Manager', date: 'Aug 20, 2026' },
  { id: 2, category: 'Payment Issue', job: 'Carpenter Needed', description: 'Payment was not received for the completed carpentry work.', priority: 'Medium', status: 'Under Review', reporter: 'Naveen Kumar', date: 'Aug 18, 2026' },
  { id: 3, category: 'Misconduct', job: 'Event Helpers Needed', description: 'Inappropriate behavior reported during event setup.', priority: 'High', status: 'Open', reporter: 'GreenLeaf Events', date: 'Aug 22, 2026' },
  { id: 4, category: 'Job Issue', job: 'Painters Required', description: 'Job description did not match the actual work requirements on site.', priority: 'Low', status: 'Resolved', reporter: 'Kiran Sai', date: 'Aug 15, 2026' },
];

/* ── Admin Stats ──────────────────────────────── */
export const adminStats = {
  totalUsers: 2486,
  activeWorkers: 1248,
  activeManagers: 186,
  activeJobs: 186,
  completedJobs: 4821,
  openComplaints: 12,
  confirmationRate: 94,
  noShowRate: 6,
  emergencyFillRate: 87,
};

/* ── Users list (for admin) ───────────────────── */
export const users = [
  { id: 1, name: 'Arjun Kumar', email: 'arjun@worklink.demo', role: ROLES.WORKER, profession: 'Electrician', rating: 4.9, status: 'Active', created: 'Jan 15, 2026' },
  { id: 2, name: 'Rajesh Manager', email: 'manager@worklink.demo', role: ROLES.MANAGER, company: 'Ravi Events', rating: 4.8, status: 'Active', created: 'Dec 10, 2025' },
  { id: 3, name: 'Ramesh Babu', email: 'ramesh@worklink.demo', role: ROLES.WORKER, profession: 'Electrician', rating: 4.7, status: 'Active', created: 'Feb 20, 2026' },
  { id: 4, name: 'Naveen Kumar', email: 'naveen@worklink.demo', role: ROLES.WORKER, profession: 'Carpenter', rating: 4.8, status: 'Active', created: 'Mar 5, 2026' },
  { id: 5, name: 'Suresh Rao', email: 'suresh@worklink.demo', role: ROLES.WORKER, profession: 'Electrician', rating: 4.5, status: 'Pending', created: 'Apr 12, 2026' },
  { id: 6, name: 'Venkat Rao', email: 'venkat@worklink.demo', role: ROLES.WORKER, profession: 'Construction Worker', rating: 4.2, status: 'Active', created: 'May 1, 2026' },
  { id: 7, name: 'Prasad Reddy', email: 'prasad@worklink.demo', role: ROLES.WORKER, profession: 'Plumber', rating: 4.6, status: 'Active', created: 'Mar 22, 2026' },
  { id: 8, name: 'Kiran Sai', email: 'kiran@worklink.demo', role: ROLES.WORKER, profession: 'Painter', rating: 4.4, status: 'Suspended', created: 'Jun 8, 2026' },
  { id: 9, name: 'Ravi Kumar', email: 'ravi@worklink.demo', role: ROLES.MANAGER, company: 'BuildPro Works', rating: 4.6, status: 'Active', created: 'Jan 5, 2026' },
  { id: 10, name: 'Admin User', email: 'admin@worklink.demo', role: ROLES.ADMIN, profession: 'Administrator', rating: null, status: 'Active', created: 'Nov 1, 2025' },
];

/* ── Work History (for worker profile) ────────── */
export const workHistory = [
  { id: 1, job: 'Electrician Required', company: 'Ravi Events', location: 'Bhimavaram', date: 'Aug 20, 2026', pay: 1000, rating: 5, review: 'Excellent work, very professional and on time.' },
  { id: 2, job: 'Maintenance Electrician', company: 'BuildPro Works', location: 'Bhimavaram', date: 'Aug 15, 2026', pay: 1100, rating: 5, review: 'Completed the work on time and performed very well.' },
  { id: 3, job: 'Event Electrician', company: 'GreenLeaf Events', location: 'Tanuku', date: 'Aug 10, 2026', pay: 950, rating: 4, review: 'Good work overall, minor delay at start.' },
  { id: 4, job: 'Wiring Installation', company: 'Sri Lakshmi Constructions', location: 'Vijayawada', date: 'Aug 5, 2026', pay: 1000, rating: 5, review: 'Expert-level wiring work, highly recommended.' },
  { id: 5, job: 'Electrician Helper', company: 'Sai Engineering', location: 'Bhimavaram', date: 'Jul 28, 2026', pay: 800, rating: 5, review: 'Very helpful and knowledgeable.' },
];

/* ── Reports Data ─────────────────────────────── */
export const reportData = {
  jobDemand: [
    { profession: 'Electrician', count: 48, percentage: 28 },
    { profession: 'Carpenter', count: 35, percentage: 20 },
    { profession: 'Event Helper', count: 30, percentage: 17 },
    { profession: 'Plumber', count: 22, percentage: 13 },
    { profession: 'Painter', count: 18, percentage: 10 },
    { profession: 'Construction', count: 12, percentage: 7 },
    { profession: 'Welder', count: 8, percentage: 5 },
  ],
  locationDemand: [
    { location: 'Bhimavaram', count: 68 },
    { location: 'Vijayawada', count: 42 },
    { location: 'Tanuku', count: 28 },
    { location: 'Rajahmundry', count: 22 },
    { location: 'Tadepalligudem', count: 16 },
  ],
  reliability: {
    confirmationRate: 94,
    noShowRate: 6,
    emergencyFillRate: 87,
    completionRate: 96,
  },
  monthlyJobs: [
    { month: 'Mar', count: 42 },
    { month: 'Apr', count: 58 },
    { month: 'May', count: 65 },
    { month: 'Jun', count: 78 },
    { month: 'Jul', count: 92 },
    { month: 'Aug', count: 86 },
  ],
};
