const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('ffa_token');

const buildHeaders = (isMultipart = false) => {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (!isMultipart) headers['Content-Type'] = 'application/json';
  return headers;
};

const handleResponse = async (res) => {
  let data;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    const message = data?.message || `Request failed with status ${res.status}`;
    throw new Error(message);
  }
  return data;
};

export const apiGet = async (path) => {
  const res = await fetch(`${API_BASE_URL}${path}`, { headers: buildHeaders() });
  return handleResponse(res);
};

export const apiPost = async (path, body) => {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: buildHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse(res);
};

export const apiPut = async (path, body) => {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'PUT',
    headers: buildHeaders(),
    body: JSON.stringify(body),
  });
  return handleResponse(res);
};

export const apiPatch = async (path, body) => {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'PATCH',
    headers: buildHeaders(),
    body: JSON.stringify(body || {}),
  });
  return handleResponse(res);
};

export const apiDelete = async (path) => {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: 'DELETE',
    headers: buildHeaders(),
  });
  return handleResponse(res);
};

// For file uploads (images / video) - body must be a FormData instance
export const apiUpload = async (path, formData, method = 'POST') => {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: buildHeaders(true),
    body: formData,
  });
  return handleResponse(res);
};

export { getToken, API_BASE_URL };
