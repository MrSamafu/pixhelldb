import { writable } from 'svelte/store';

// Store pour les erreurs API
export const accessoiresError = writable(null);

const API_URL = 'http://141.95.159.41:3000/api/accessoires';
export const accessoires = writable([]);

export const fetchAccessoires = async () => {
    if (typeof window === 'undefined') {
        console.error('fetchAccessoires doit être appelé côté client.');
        return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        console.error('Aucun token trouvé, impossible de récupérer les accessoires.');
        return;
    }

    try {
        const res = await fetch(API_URL, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!res.ok) {
            throw new Error(`Erreur lors de la récupération des accessoires : ${res.statusText}`);
        }

        const data = await res.json();
        accessoires.set(data);
    } catch (error) {
        accessoiresError.set(error.message || 'Erreur lors de la récupération des accessoires');
        console.error('Erreur lors de la récupération des accessoires :', error);
    }
};

// Création d'un accessoire
export const createAccessoire = async (accessoireData) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(accessoireData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        accessoiresError.set(error.message || 'Erreur création accessoire');
        console.error('Erreur création accessoire :', error);
        return null;
    }
};

// Modification d'un accessoire
export const updateAccessoire = async (id, accessoireData) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(accessoireData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        accessoiresError.set(error.message || 'Erreur modification accessoire');
        console.error('Erreur modification accessoire :', error);
        return null;
    }
};

// Suppression d'un accessoire
export const deleteAccessoire = async (id) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        return true;
    } catch (error) {
        accessoiresError.set(error.message || 'Erreur suppression accessoire');
        console.error('Erreur suppression accessoire :', error);
        return false;
    }
};

// Ajouter un accessoire à la collection
export const addAccessoireToCollection = async (accessoireId) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(`${API_URL}/collection`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ accessoireId })
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        accessoiresError.set(error.message || 'Erreur ajout accessoire à la collection');
        console.error('Erreur ajout accessoire à la collection :', error);
        return null;
    }
};

// Supprimer un accessoire de la collection
export const removeAccessoireFromCollection = async (accessoireId) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(`${API_URL}/collection/${accessoireId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        return true;
    } catch (error) {
        accessoiresError.set(error.message || 'Erreur suppression accessoire de la collection');
        console.error('Erreur suppression accessoire de la collection :', error);
        return false;
    }
};

// Vérifier si l'utilisateur possède un accessoire
export const userHasAccessoire = async (accessoireId) => {
    if (typeof window === 'undefined') return false;
    const token = localStorage.getItem('token');
    if (!token) return false;
    try {
        const res = await fetch(`${API_URL}/collection/${accessoireId}/check`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        const result = await res.json();
        return result.hasAccessoire === true;
    } catch (error) {
        accessoiresError.set(error.message || 'Erreur vérification possession accessoire');
        console.error('Erreur vérification possession accessoire :', error);
        return false;
    }
};