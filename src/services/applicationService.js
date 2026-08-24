import { applications as mockApps } from '../data/mockData.js';

let localApps = [...mockApps];

const applicationService = {
  async getAll() {
    await new Promise(r => setTimeout(r, 300));
    return [...localApps];
  },

  async getByJobId(jobId) {
    await new Promise(r => setTimeout(r, 200));
    return localApps.filter(a => a.jobId === jobId);
  },

  async updateStatus(id, status) {
    await new Promise(r => setTimeout(r, 300));
    localApps = localApps.map(a => a.id === id ? { ...a, status } : a);
    return localApps.find(a => a.id === id);
  },

  async apply(jobId, workerId) {
    await new Promise(r => setTimeout(r, 500));
    const newApp = {
      id: Date.now(),
      workerId,
      jobId,
      status: 'New',
      applied: 'Just now',
      match: Math.floor(Math.random() * 20) + 80,
    };
    localApps = [newApp, ...localApps];
    return newApp;
  },

  reset() {
    localApps = [...mockApps];
  },
};

export default applicationService;
