const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

export const getDashboardStats = async () => {
  const response = await fetch(`${API_BASE_URL}/dashboard`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    throw new Error(
      payload?.message || `Failed to load dashboard statistics (${response.status})`
    );
  }

  return payload;
};
