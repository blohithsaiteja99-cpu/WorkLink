import { conversations as mockConvos } from '../data/mockData.js';

let localConvos = [...mockConvos];

const messageService = {
  async getConversations() {
    await new Promise(r => setTimeout(r, 200));
    return [...localConvos];
  },

  async getMessages(conversationId) {
    await new Promise(r => setTimeout(r, 200));
    const convo = localConvos.find(c => c.id === conversationId);
    return convo ? convo.messages : [];
  },

  async sendMessage(conversationId, text) {
    await new Promise(r => setTimeout(r, 300));
    const msg = { id: Date.now(), sender: 'me', text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    localConvos = localConvos.map(c =>
      c.id === conversationId
        ? { ...c, messages: [...c.messages, msg], lastMessage: text, time: 'Now' }
        : c
    );
    return msg;
  },
};

export default messageService;
