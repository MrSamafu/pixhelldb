// Fonction permettant de récupérer les jeux dans la BDD
import { writable } from 'svelte/store';

// Store pour les erreurs API
export const jeuxError = writable(null);

const API_URL = 'http://141.95.159.41:3000/api/jeux'; // À extraire dans un fichier de config/env si besoin
export const jeux = writable([]);

export const fetchJeux = async () => {
    // Vérification d'exécution côté client
    if (typeof window === 'undefined') {
        console.error('fetchJeux doit être appelé côté client.');
        return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        console.error('Aucun token trouvé, impossible de récupérer les jeux.');
        return;
    }
    console.log("Fetching jeux with token:", token);

    try {
        const res = await fetch(API_URL, {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        console.log(res);

        if (!res.ok) {
            throw new Error(`Erreur lors de la récupération des jeux : ${res.statusText}`);
        }

        const data = await res.json();
        return data;
    } catch (error) {
        jeuxError.set(error.message || 'Erreur lors de la récupération des jeux');
        console.error('Erreur lors de la récupération des jeux :', error);
    }
};

// Création d'un jeu
export const createJeu = async (jeuData) => {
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
            body: JSON.stringify(jeuData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        jeuxError.set(error.message || 'Erreur création jeu');
        console.error('Erreur création jeu :', error);
        return null;
    }
};

// Modification d'un jeu
export const updateJeu = async (id, jeuData) => {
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
            body: JSON.stringify(jeuData)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        jeuxError.set(error.message || 'Erreur modification jeu');
        console.error('Erreur modification jeu :', error);
        return null;
    }
};

// Suppression d'un jeu
export const deleteJeu = async (id) => {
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
        jeuxError.set(error.message || 'Erreur suppression jeu');
        console.error('Erreur suppression jeu :', error);
        return false;
    }
};

// Ajouter un jeu à la collection personnelle de l'utilisateur
export const addJeuToCollection = async (jeuId) => {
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
            body: JSON.stringify({ jeuId })
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    } catch (error) {
        jeuxError.set(error.message || 'Erreur ajout jeu à la collection');
        console.error('Erreur ajout jeu à la collection :', error);
        return null;
    }
};

// Supprimer un jeu de la collection personnelle de l'utilisateur
export const removeJeuFromCollection = async (jeuId) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(`${API_URL}/collection/${jeuId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        return true;
    } catch (error) {
        jeuxError.set(error.message || 'Erreur suppression jeu de la collection');
        console.error('Erreur suppression jeu de la collection :', error);
        return false;
    }
};

// Vérifier si l'utilisateur possède un jeu spécifique
export const userHasJeu = async (jeuId) => {
    if (typeof window === 'undefined') return false;
    const token = localStorage.getItem('token');
    if (!token) return false;
    try {
        const res = await fetch(`${API_URL}/collection/${jeuId}/check`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        const result = await res.json();
        // On suppose que l'API retourne { hasJeu: true/false }
        return result.hasJeu === true;
    } catch (error) {
        jeuxError.set(error.message || 'Erreur vérification possession jeu');
        console.error('Erreur vérification possession jeu :', error);
        return false;
    }
};

// Récupérer les jeux par console
export const fetchJeuxByConsole = async (consoleId) => {
    if (typeof window === 'undefined') return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(`${API_URL}/console/${consoleId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        jeux.set(data);
        return data;
    } catch (error) {
        jeuxError.set(error.message || 'Erreur récupération jeux par console');
        console.error('Erreur récupération jeux par console :', error);
        return null;
    }
};