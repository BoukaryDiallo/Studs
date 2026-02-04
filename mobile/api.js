import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://192.168.11.113:3000/api';

const getToken = async () => {
  return await AsyncStorage.getItem('token');
};

const authHeaders = async () => {
  const token = await getToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Erreur serveur');
  }
  return data;
};

// Auth

export const register = async (nom, email, password) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nom, email, password }),
  });
  return await handleResponse(response);
};

export const login = async (email, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return await handleResponse(response);
};

export const getProfile = async () => {
  const headers = await authHeaders();
  const response = await fetch(`${API_URL}/auth/me`, { headers });
  return await handleResponse(response);
};

// Étudiants

export const getEtudiants = async () => {
  const headers = await authHeaders();
  const response = await fetch(`${API_URL}/students`, { headers });
  return await handleResponse(response);
};

export const getEtudiant = async (id) => {
  const headers = await authHeaders();
  const response = await fetch(`${API_URL}/students/${id}`, { headers });
  return await handleResponse(response);
};

export const ajouterEtudiant = async (etudiant) => {
  const headers = await authHeaders();
  const response = await fetch(`${API_URL}/students`, {
    method: 'POST',
    headers,
    body: JSON.stringify(etudiant),
  });
  return await handleResponse(response);
};

export const modifierEtudiant = async (id, etudiant) => {
  const headers = await authHeaders();
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(etudiant),
  });
  return await handleResponse(response);
};

export const supprimerEtudiant = async (id) => {
  const headers = await authHeaders();
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: 'DELETE',
    headers,
  });
  return await handleResponse(response);
};
