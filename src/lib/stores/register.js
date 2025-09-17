// Store et fonction pour la gestion de l'inscription
import { goto } from '$app/navigation';

export const register = async (userData) => {
    try {
        const response = await fetch('http://141.95.159.41:3000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Erreur lors de l\'inscription');
        }

        const data = await response.json();
        
        // Si l'inscription réussit, redirige vers la page de connexion
        goto('/login');
        
        return data;
    } catch (error) {
        console.error('Erreur lors de l\'inscription:', error);
        throw error;
    }
};