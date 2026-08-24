import { workers as mockWorkers } from '../data/mockData.js';

const workerService = {
  async getAll() {
    await new Promise(r => setTimeout(r, 300));
    return [...mockWorkers];
  },

  async getById(id) {
    await new Promise(r => setTimeout(r, 200));
    return mockWorkers.find(w => w.id === id) || null;
  },

  async search(query) {
    await new Promise(r => setTimeout(r, 200));
    const q = query.toLowerCase();
    return mockWorkers.filter(w =>
      `${w.name} ${w.profession} ${w.skills.join(' ')} ${w.location}`.toLowerCase().includes(q)
    );
  },

  async getNearby(limit = 7) {
    await new Promise(r => setTimeout(r, 200));
    return [...mockWorkers]
      .filter(w => w.availability === 'Available')
      .sort((a, b) => a.distance - b.distance)
      .slice(0, limit);
  },
};

export default workerService;
