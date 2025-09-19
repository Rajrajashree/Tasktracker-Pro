import axios from 'axios';

// const API_BASE = "http://13.61.124.146:8082"; // task-service
// const AUTH_BASE = "http://13.61.124.146:8081"; // auth-service

const API_BASE = "http://localhost:8082"; // task-service
const AUTH_BASE = "http://localhost:8081"; // auth-service

// const API_BASE = "https://friday-strip-accepting-rp.trycloudflare.com"; // task-service
// const AUTH_BASE = "https://ind-complicated-cabin-flood.trycloudflare.com"; // auth-service


// Auth APIs
export const register = (data) =>
  axios.post(`${AUTH_BASE}/auth/register`, data, {
    headers: { "Content-Type": "application/json" }
  });

export const login = (data) =>
  axios.post(`${AUTH_BASE}/auth/login`, data, {
    headers: { "Content-Type": "application/json" }
  });

// Task APIs with Bearer Token
export const getTasks = (token) =>
  axios.get(`${API_BASE}/tasks`, {
    headers: { Authorization: `Bearer ${token}` }
  });

export const createTask = (data, token) =>
  axios.post(`${API_BASE}/tasks`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });

export const updateTask = (id, data, token) =>
  axios.put(`${API_BASE}/tasks/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  });

export const deleteTask = (id, token) =>
  axios.delete(`${API_BASE}/tasks/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });