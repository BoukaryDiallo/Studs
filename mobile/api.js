const API_URL = 'http://10.0.2.2:3000/api';

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Erreur serveur');
  }
  return data;
};

export const getEtudiants = async () => {
  const response = await fetch(`${API_URL}/students`);
  return await handleResponse(response);
};

export const getEtudiant = async (id) => {
  const response = await fetch(`${API_URL}/students/${id}`);
  return await handleResponse(response);
};

export const ajouterEtudiant = async (etudiant) => {
  const response = await fetch(`${API_URL}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(etudiant),
  });
  return await handleResponse(response);
};

export const modifierEtudiant = async (id, etudiant) => {
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(etudiant),
  });
  return await handleResponse(response);
};

export const supprimerEtudiant = async (id) => {
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: 'DELETE',
  });
  return await handleResponse(response);
};
