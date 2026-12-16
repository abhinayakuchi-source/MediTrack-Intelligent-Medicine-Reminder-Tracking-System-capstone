const BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
export async function request(path, { method='GET', body, token, signal } = {}) {
  let response;
  try {
    response = await fetch(BASE + path, {
      method, signal,
      headers: { ...(body !== undefined ? {'Content-Type':'application/json'} : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {})
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Unable to reach the server. Check the connection and try again.');
  }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Request failed.');
    error.status = response.status;
    if (response.status === 401 && token) window.dispatchEvent(new Event('meditrack:expired'));
    throw error;
  }
  return data;
}
