
export const BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

// API URL (used for data fetching)
export const API_URL = `${BASE_URL}/api`;

export default {
    BASE_URL,
    API_URL
};
