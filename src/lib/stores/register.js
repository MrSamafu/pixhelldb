// Store et fonction pour la gestion de l'inscription
import { goto } from '$app/navigation';

export const register = async (userData) => {
    try {
    
        const response = await fetch('http://141.95.159.41:3000/utilisateurs/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
            const data = await response.json();
            
            if (!response.ok) {
                throw new Error(data.message || 'Erreur lors de l\'inscription');
            }

            // Si l'inscription réussit, redirige vers la page de connexion
            goto('/login');
            return data;
        } else {
            const text = await response.text();
            console.error('Réponse non-JSON reçue:', text);
            throw new Error('Le serveur a retourné une réponse invalide');
        }
    } catch (error) {
        console.error('Erreur lors de l\'inscription:', error);
        throw error;
    }
};