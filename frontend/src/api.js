function getToken() {
  return localStorage.getItem('admin_token');
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function getServices() {
  const r = await fetch(`${API}/services`);
  return r.json();
}

const API = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api` 
  : 'http://localhost:4000/api';

export async function login(password) {
  const r = await fetch(`${API}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  if (!r.ok) throw new Error('Неверный пароль');
  const { token } = await r.json();
  localStorage.setItem('admin_token', token);
  return token;
}

export async function logout() {
  await fetch(`${API}/logout`, {
    method: 'POST',
    headers: authHeaders(),
  });
  localStorage.removeItem('admin_token');
}

export function isLoggedIn() {
  return !!getToken();
}

export async function createService(formData) {
  const r = await fetch(`${API}/services`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  });
  if (r.status === 401) {
    localStorage.removeItem('admin_token');
    throw new Error('Сессия истекла, войдите заново');
  }
  return r.json();
}

export async function deleteService(id) {
  const r = await fetch(`${API}/services/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  if (r.status === 401) {
    localStorage.removeItem('admin_token');
    throw new Error('Сессия истекла, войдите заново');
  }
}