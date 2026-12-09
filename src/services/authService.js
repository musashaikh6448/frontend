import api from './api';

/**
 * Unwraps common Express JSON shapes ({ token, user } or { data: { token, user } }).
 */
function extractAuthResponse(payload) {
  const root = payload?.data && typeof payload.data === 'object' && !Array.isArray(payload.data)
    ? payload.data
    : payload;

  const token = root?.token || root?.accessToken || payload?.token || null;
  const user = root?.user || payload?.user || (root?.email ? root : null);

  return { token, user, raw: payload };
}

/**
 * Registers a new user account.
 */
export async function registerUser(userData) {
  const response = await api.post('/auth/register', userData);
  return extractAuthResponse(response.data);
}

/**
 * Logs in an existing user and returns token + user details.
 */
export async function loginUser(credentials) {
  const response = await api.post('/auth/login', credentials);
  return extractAuthResponse(response.data);
}

/**
 * Fetches the currently authenticated user's profile.
 */
export async function getProfile() {
  const response = await api.get('/auth/profile');
  const payload = response.data;
  return payload?.user || payload?.data?.user || payload?.data || payload;
}

const authService = {
  register: registerUser,
  login: loginUser,
  getProfile,
};

export default authService;
