import { adminStats, users as mockUsers, complaints as mockComplaints, reportData } from '../data/mockData.js';

let localUsers = [...mockUsers];
let localComplaints = [...mockComplaints];

const adminService = {
  async getStats() {
    await new Promise(r => setTimeout(r, 300));
    return { ...adminStats };
  },

  async getUsers() {
    await new Promise(r => setTimeout(r, 300));
    return [...localUsers];
  },

  async updateUserStatus(id, status) {
    await new Promise(r => setTimeout(r, 300));
    localUsers = localUsers.map(u => u.id === id ? { ...u, status } : u);
    return localUsers.find(u => u.id === id);
  },

  async getComplaints() {
    await new Promise(r => setTimeout(r, 300));
    return [...localComplaints];
  },

  async updateComplaintStatus(id, status) {
    await new Promise(r => setTimeout(r, 300));
    localComplaints = localComplaints.map(c => c.id === id ? { ...c, status } : c);
    return localComplaints.find(c => c.id === id);
  },

  async addComplaint(complaint) {
    await new Promise(r => setTimeout(r, 500));
    const c = { ...complaint, id: Date.now(), status: 'Open', date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) };
    localComplaints = [c, ...localComplaints];
    return c;
  },

  async getReports() {
    await new Promise(r => setTimeout(r, 300));
    return { ...reportData };
  },
};

export default adminService;
