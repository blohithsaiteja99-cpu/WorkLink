const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * Base API client — all services use this to make requests.
 * Currently returns mock data; replace fetch calls when the
 * Spring Boot backend is ready.
 */
class ApiClient {
  constructor() {
    this.baseUrl = BASE_URL;
  }

  getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('worklink_token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  async request(method, path, body = null) {
    const options = {
      method,
      headers: this.getHeaders(),
    };
    if (body) {
      options.body = JSON.stringify(body);
    }
    try {
      const response = await fetch(`${this.baseUrl}${path}`, options);
      if (response.status === 401) {
        localStorage.removeItem('worklink_token');
        localStorage.removeItem('worklink_user');
        window.location.href = '/login';
        return null;
      }
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`API ${method} ${path} failed:`, error);
      throw error;
    }
  }

  get(path) { return this.request('GET', path); }
  post(path, body) { return this.request('POST', path, body); }
  put(path, body) { return this.request('PUT', path, body); }
  patch(path, body) { return this.request('PATCH', path, body); }
  delete(path) { return this.request('DELETE', path); }
}

const api = new ApiClient();
export default api;
