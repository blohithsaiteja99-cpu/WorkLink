import { notifications as mockNotifs } from '../data/mockData.js';

let localNotifs = [...mockNotifs];

const notificationService = {
  async getAll() {
    await new Promise(r => setTimeout(r, 200));
    return [...localNotifs];
  },

  async getUnreadCount() {
    return localNotifs.filter(n => !n.read).length;
  },

  async markAsRead(id) {
    localNotifs = localNotifs.map(n => n.id === id ? { ...n, read: true } : n);
    return true;
  },

  async markAllRead() {
    localNotifs = localNotifs.map(n => ({ ...n, read: true }));
    return true;
  },

  async add(notification) {
    const n = { ...notification, id: Date.now(), read: false, time: 'Just now' };
    localNotifs = [n, ...localNotifs];
    return n;
  },
};

export default notificationService;
