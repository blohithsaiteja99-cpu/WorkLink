import { jobs as mockJobs } from '../data/mockData.js';

let localJobs = [...mockJobs];

const jobService = {
  async getAll() {
    await new Promise(r => setTimeout(r, 300));
    return [...localJobs];
  },

  async getById(id) {
    await new Promise(r => setTimeout(r, 200));
    return localJobs.find(j => j.id === id) || null;
  },

  async create(jobData) {
    await new Promise(r => setTimeout(r, 500));
    const newJob = {
      ...jobData,
      id: Date.now(),
      applicants: 0,
      status: 'Open',
      urgent: false,
    };
    localJobs = [newJob, ...localJobs];
    return newJob;
  },

  async update(id, data) {
    await new Promise(r => setTimeout(r, 300));
    localJobs = localJobs.map(j => j.id === id ? { ...j, ...data } : j);
    return localJobs.find(j => j.id === id);
  },

  async delete(id) {
    await new Promise(r => setTimeout(r, 300));
    localJobs = localJobs.filter(j => j.id !== id);
    return true;
  },

  /** Reset to original mock data */
  reset() {
    localJobs = [...mockJobs];
  },
};

export default jobService;
