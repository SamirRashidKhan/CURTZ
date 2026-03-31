export const API_BASE_URL = 'http://localhost:4000/api';

const getAuthToken = () => localStorage.getItem('cutz_token');
const setAuthToken = (token) => localStorage.setItem('cutz_token', token);

export const authFetch = async (endpoint, options = {}) => {
  let token = getAuthToken();
  const defaultUser = { name: "Default User", email: "user@cutz.ai", password: "password123" };

  // Auto-login/register if no token
  if (!token && !endpoint.includes('/auth/')) {
    try {
      let res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(defaultUser)
      });
      let data = await res.json();
      
      if (!res.ok && data.message === "Email already in use") {
        res = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: defaultUser.email, password: defaultUser.password })
        });
        data = await res.json();
      }

      if (data.success && data.data.token) {
        setAuthToken(data.data.token);
        token = data.data.token;
      }
    } catch (e) {
      console.error("Auto auth failed:", e);
    }
  }

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });
  
  return response.json();
};

export const api = {
  // Auth
  login: (email, password) => authFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password) => authFetch('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }),
  
  // Projects
  getProjects: () => authFetch('/projects'),
  createProject: (title, prompt) => authFetch('/projects', { method: 'POST', body: JSON.stringify({ title, prompt }) }),
  getProject: (id) => authFetch(`/projects/${id}`),
  updateProjectStatus: (id, status) => authFetch(`/projects/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
  
  // AI Generate
  generateVideo: (prompt, title) => authFetch('/generate-video', { method: 'POST', body: JSON.stringify({ prompt, title }) }),
  
  // Analytics
  getAnalytics: () => authFetch('/analytics/summary'),
};
