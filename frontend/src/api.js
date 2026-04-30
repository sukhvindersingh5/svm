// Central API base URL — reads from Vite env var in production, falls back to localhost for dev
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default API_BASE_URL;
