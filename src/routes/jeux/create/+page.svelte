<script>
    import { createJeu } from '$lib/models/jeux';
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';
    import { user } from '$lib/stores/auth';

    let formData = {
        titre: '',
        description: '',
        annee_sortie: new Date().getFullYear(),
        console: '',
        genre: '',
        developpeur: '',
        editeur: '',
        mode_jeu: '',
        id_createur: $user?.id || null  // Assigner l'ID de l'utilisateur connecté ou null
    };
    
    let error = '';
    let loading = false;
    let consoles = [];

    onMount(async () => {
        try {
            // Récupérer la liste des consoles pour le select
            const response = await fetch('http://141.95.159.41:3000/api/consoles', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            if (!response.ok) throw new Error('Erreur lors de la récupération des consoles');
            consoles = await response.json();
        } catch (err) {
            error = err.message;
        }
    });

    async function handleSubmit() {
        try {
            loading = true;
            error = '';

            if (!formData.titre || !formData.description || !formData.console) {
                throw new Error('Veuillez remplir tous les champs obligatoires');
            }

            const result = await createJeu(formData);
            if (result) {
                goto('/jeux');
            }
        } catch (err) {
            error = err.message;
        } finally {
            loading = false;
        }
    }

    function handleCancel() {
        goto('/jeux');
    }
</script>

<div class="create-game-container">
    <h1>Créer un nouveau jeu</h1>

    <form on:submit|preventDefault={handleSubmit} class="game-form">
        <div class="form-group">
            <label for="nom">Nom du jeu *</label>
            <input
                type="text"
                id="nom"
                bind:value={formData.titre}
                required
                placeholder="Ex: Super Mario Bros."
            />
        </div>

        <div class="form-group">
            <label for="description">Description *</label>
            <textarea
                id="description"
                bind:value={formData.description}
                required
                rows="4"
                placeholder="Description du jeu..."
            ></textarea>
        </div>

        <div class="form-row">
            <div class="form-group">
                <label for="console">Console *</label>
                <select id="console" bind:value={formData.console} required>
                    <option value="">Sélectionner une console</option>
                    {#each consoles as console}
                        <option value={console.id}>{console.nom}</option>
                    {/each}
                </select>
            </div>

            <div class="form-group">
                <label for="annee">Année de sortie</label>
                <input
                    type="number"
                    id="annee"
                    bind:value={formData.annee_sortie}
                    min="1950"
                    max={new Date().getFullYear()}
                />
            </div>
        </div>

        <div class="form-row">
            <div class="form-group">
                <label for="developpeur">Développeur</label>
                <input
                    type="text"
                    id="developpeur"
                    bind:value={formData.developpeur}
                    placeholder="Ex: Nintendo"
                />
            </div>

            <div class="form-group">
                <label for="editeur">Éditeur</label>
                <input
                    type="text"
                    id="editeur"
                    bind:value={formData.editeur}
                    placeholder="Ex: Nintendo"
                />
            </div>
        </div>

        <div class="form-row">
            <div class="form-group">
                <label for="genre">Genre</label>
                <input
                    type="text"
                    id="genre"
                    bind:value={formData.genre}
                    placeholder="Ex: Plateforme"
                />
            </div>

            <div class="form-group">
                <label for="mode_jeu">Mode de jeu</label>
                <input
                    type="text"
                    id="mode_jeu"
                    bind:value={formData.mode_jeu}
                    placeholder="Ex: Solo, Multijoueur"
                />
            </div>
        </div>

        {#if error}
            <div class="error-message">{error}</div>
        {/if}

        <div class="form-actions">
            <button type="button" class="button secondary" on:click={handleCancel}>
                Annuler
            </button>
            <button type="submit" class="button primary" disabled={loading}>
                {loading ? 'Création...' : 'Créer le jeu'}
            </button>
        </div>
    </form>
</div>

<style lang="scss">
.create-game-container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;

    h1 {
        color: var(--text-primary);
        margin-bottom: 2rem;
        text-align: center;
        font-size: 2rem;
        text-transform: uppercase;
        letter-spacing: 2px;
    }
}

.game-form {
    background: var(--background-secondary);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.form-group {
    margin-bottom: 1.5rem;
    width: 100%;

    label {
        display: block;
        margin-bottom: 0.5rem;
        color: var(--text-primary);
        font-weight: 600;
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    input, select, textarea {
        width: 100%;
        padding: 0.8rem 1rem;
        border: 2px solid var(--border-color);
        border-radius: 8px;
        background: var(--background-primary);
        color: var(--text-primary);
        font-size: 1rem;
        transition: all 0.3s ease;

        &:focus {
            outline: none;
            border-color: var(--accent-primary);
            box-shadow: 0 0 0 3px rgba(var(--accent-primary-rgb), 0.2);
        }

        &::placeholder {
            color: var(--text-secondary);
            opacity: 0.7;
        }
    }

    textarea {
        resize: vertical;
        min-height: 120px;
    }

    select {
        appearance: none;
        background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
        background-repeat: no-repeat;
        background-position: right 1rem center;
        background-size: 1em;
        padding-right: 2.5rem;
    }
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
}

.error-message {
    color: var(--error);
    margin: 1rem 0;
    padding: 1rem;
    border-radius: 8px;
    background: var(--error-bg);
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &::before {
        content: "⚠️";
    }
}

.form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 2.5rem;
    padding-top: 1.5rem;
    border-top: 2px solid var(--border-color);

    button {
        padding: 0.8rem 2rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 1rem;
        transition: all 0.3s ease;
        cursor: pointer;
        
        &.secondary {
            background: var(--background-primary);
            color: var(--text-primary);
            border: 2px solid var(--border-color);

            &:hover {
                background: var(--background-hover);
                border-color: var(--text-primary);
            }
        }
        
        &.primary {
            background: var(--accent-primary);
            color: white;
            border: none;
            
            &:hover {
                background: var(--accent-secondary);
                transform: translateY(-1px);
            }
            
            &:disabled {
                opacity: 0.7;
                cursor: not-allowed;
                transform: none;
            }
        }
    }
}

@media (max-width: 768px) {
    .create-game-container {
        padding: 0 0.5rem;

        h1 {
            font-size: 1.5rem;
        }
    }

    .game-form {
        padding: 1.5rem;
    }

    .form-row {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .form-actions {
        flex-direction: column-reverse;
        
        button {
            width: 100%;
        }
    }
}
</style>