const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

export async function apiHealth() {
  const r = await fetch(`${API_BASE}/health`);
  if (!r.ok) throw new Error('Health check failed');
  return r.json();
}

export async function apiGenerate(payload) {
  const r = await fetch(`${API_BASE}/generate`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function apiList() {
  const r = await fetch(`${API_BASE}/networks`);
  if (!r.ok) throw new Error('List failed');
  return r.json();
}

export async function apiSave(network) {
  const r = await fetch(`${API_BASE}/networks`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(network),
  });
  if (!r.ok) throw new Error('Save failed');
  return r.json();
}

export async function apiGet(id) {
  const r = await fetch(`${API_BASE}/networks/${id}`);
  if (!r.ok) throw new Error('Get failed');
  return r.json();
}

export async function apiDelete(id) {
  const r = await fetch(`${API_BASE}/networks/${id}`, { method: 'DELETE' });
  if (!r.ok) throw new Error('Delete failed');
  return r.json();
}
