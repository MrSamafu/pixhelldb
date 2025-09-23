<script>
    import { page } from '$app/stores';
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { userHasJeu, addJeuToCollection, removeJeuFromCollection } from '$lib/models/jeux';
    
    const jeuId = $page.params.id;
    let jeu = null;
    let loading = true;
    let error = '';
    let isInCollection = false;

    onMount(async () => {
        try {
            // Récupérer les détails du jeu
            const response = await fetch(`http://141.95.159.41:3000/api/jeux/${jeuId}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (!response.ok) throw new Error('Erreur lors de la récupération du jeu');
            
            jeu = await response.json();
            
            // Vérifier si le jeu est dans la collection
            isInCollection = await userHasJeu(jeuId);
        } catch (err) {
            error = err.message;
        } finally {
            loading = false;
        }
    });

    async function toggleCollection() {
        try {
            if (isInCollection) {
                await removeJeuFromCollection(jeuId);
            } else {
                await addJeuToCollection(jeuId);
            }
            isInCollection = !isInCollection;
        } catch (err) {
            error = err.message;
        }
    }

    function handleEdit() {
        goto(`/jeux/${jeuId}/edit`);
    }

    function handleBack() {
        goto('/jeux');
    }
</script>

<div class="game-detail-container">
    <button class="button back-button" on:click={handleBack}>
        <i class="bi bi-arrow-left"></i>
        Retour
    </button>

    {#if loading}
        <div class="loading">Chargement du jeu...</div>
    {:else if error}
        <div class="error">{error}</div>
    {:else if jeu}
        <div class="game-detail-card">
            <h1>{jeu.nom}</h1>
            
            <div class="game-meta">
                <span class="console">{jeu.console}</span>
                <span class="year">{jeu.annee}</span>
                <span class="genre">{jeu.genre}</span>
            </div>

            <p class="description">{jeu.description}</p>

            <div class="info-grid">
                <div class="info-item">
                    <strong>Développeur:</strong>
                    <span>{jeu.developpeur || 'Non spécifié'}</span>
                </div>
                <div class="info-item">
                    <strong>Éditeur:</strong>
                    <span>{jeu.editeur || 'Non spécifié'}</span>
                </div>
                <div class="info-item">
                    <strong>Mode de jeu:</strong>
                    <span>{jeu.mode_jeu || 'Non spécifié'}</span>
                </div>
            </div>

            <div class="action-buttons">
                <button class="button" on:click={handleEdit}>
                    <i class="bi bi-pencil"></i>
                    Modifier
                </button>
                <button 
                    class="button {isInCollection ? 'danger' : 'success'}" 
                    on:click={toggleCollection}
                >
                    {#if isInCollection}
                        <i class="bi bi-dash-circle"></i>
                        Retirer de ma collection
                    {:else}
                        <i class="bi bi-plus-circle"></i>
                        Ajouter à ma collection
                    {/if}
                </button>
            </div>
        </div>
    {/if}
</div>

<style lang="scss">
.game-detail-container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;
}

.back-button {
    margin-bottom: 2rem;
}

.game-detail-card {
    background: var(--background-secondary);
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

    h1 {
        margin: 0 0 1rem;
        color: var(--text-primary);
        font-size: 2rem;
    }
}

.game-meta {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    color: var(--text-accent);
    font-size: 0.9em;

    span {
        background: var(--background-primary);
        padding: 0.3rem 0.8rem;
        border-radius: 4px;
    }
}

.description {
    color: var(--text-secondary);
    margin-bottom: 2rem;
    line-height: 1.6;
}

.info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
}

.info-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    strong {
        color: var(--text-accent);
        font-size: 0.9em;
    }

    span {
        color: var(--text-primary);
    }
}

.action-buttons {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;

    .button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
}

.loading, .error {
    text-align: center;
    padding: 2rem;
    color: var(--text-primary);
}

.error {
    color: var(--error);
}
</style>