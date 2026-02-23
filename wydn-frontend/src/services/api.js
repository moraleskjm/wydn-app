import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8080/api',
});

// Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const registerUser = (data) => API.post('/users/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getPublicEvents = () => API.get('/events');
export const createEvent = (data) => API.post('/events', data);
export const createJoinRequest = (data) => API.post('/join-requests', data);
export const getMyRequests = (userId) => API.get(`/join-requests/user/${userId}`);
export const getMyEvents = (hostId) => API.get(`/events/host/${hostId}`);
export const getRequestsForEvent = (eventId) => API.get(`/join-requests/event/${eventId}`);
export const updateRequestStatus = (requestId, status) => API.patch(`/join-requests/${requestId}/status?status=${status}`);