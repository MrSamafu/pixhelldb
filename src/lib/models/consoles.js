// Fonction permettant de récupérer les consoles dans la BDD
import { writable } from 'svelte/store';

// Store pour les erreurs API
export const consolesError = writable(null);

const API_URL = 'http://141.95.159.41:3000/api/consoles'; // À extraire dans un fichier de config/env si besoin
export const consoles = writable([]);
export const fetchConsoles = async () => {
    // Vérification d'exécution côté client
    if (typeof window === 'undefined') {
        console.error('fetchConsoles doit être appelé côté client.');
        return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        console.error('Aucun token trouvé, impossible de récupérer les consoles.');
        return;
    }

    try {
        const res = await fetch(API_URL, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!res.ok) {
            throw new Error(`Erreur lors de la récupération des consoles : ${res.statusText}`);
        }

        const data = await res.json();
        consoles.set(data);
    } catch (error) {
        consolesError.set(error.message || 'Erreur lors de la récupération des consoles');
        console.error('Erreur lors de la récupération des consoles :', error);
    }
};

// Création d'une console
export const createConsole = async (consoleData) => {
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
            body: JSON.stringify(consoleData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        consolesError.set(error.message || 'Erreur création console');
        console.error('Erreur création console :', error);
        return null;
    }
};

// Modification d'une console
export const updateConsole = async (id, consoleData) => {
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
            body: JSON.stringify(consoleData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        consolesError.set(error.message || 'Erreur modification console');
        console.error('Erreur modification console :', error);
        return null;
    }
};

// Suppression d'une console
export const deleteConsole = async (id) => {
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
        consolesError.set(error.message || 'Erreur suppression console');
        console.error('Erreur suppression console :', error);
        return false;
    }
};

// Ajouter une console à la collection personnelle de l'utilisateur
export const addConsoleToCollection = async (consoleId) => {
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
            body: JSON.stringify({ consoleId })
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        consolesError.set(error.message || 'Erreur ajout console à la collection');
        console.error('Erreur ajout console à la collection :', error);
        return null;
    }
};

// Supprimer une console de la collection personnelle de l'utilisateur
export const removeConsoleFromCollection = async (consoleId) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(`${API_URL}/collection/${consoleId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        return true;
    } catch (error) {
        consolesError.set(error.message || 'Erreur suppression console de la collection');
        console.error('Erreur suppression console de la collection :', error);
        return false;
    }
};

// Vérifier si l'utilisateur possède une console spécifique
export const userHasConsole = async (consoleId) => {
    if (typeof window === 'undefined') return false;
    const token = localStorage.getItem('token');
    if (!token) return false;
    try {
        const res = await fetch(`${API_URL}/collection/${consoleId}/check`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        const result = await res.json();
        // On suppose que l'API retourne { hasConsole: true/false }
        return result.hasConsole === true;
    } catch (error) {
        consolesError.set(error.message || 'Erreur vérification possession console');
        console.error('Erreur vérification possession console :', error);
        return false;
    }
};