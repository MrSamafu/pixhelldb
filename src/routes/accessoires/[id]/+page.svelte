<script>
    import { page } from '$app/stores';
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { userHasAccessoire, addAccessoireToCollection, removeAccessoireFromCollection } from '$lib/models/accessoires';
    
    const accessoireId = $page.params.id;
    let accessoire = null;
    let loading = true;
    let error = '';
    let isInCollection = false;

    onMount(async () => {
        try {
            // Récupérer les détails de l'accessoire
            const response = await fetch(`http://141.95.159.41:3000/api/accessoires/${accessoireId}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            if (!response.ok) throw new Error('Erreur lors de la récupération de l\'accessoire');
            
            accessoire = await response.json();
            
            // Vérifier si l'accessoire est dans la collection
            isInCollection = await userHasAccessoire(accessoireId);
        } catch (err) {
            error = err.message;
        } finally {
            loading = false;
        }
    });

    async function toggleCollection() {
        try {
            if (isInCollection) {
                await removeAccessoireFromCollection(accessoireId);
            } else {
                await addAccessoireToCollection(accessoireId);
            }
            isInCollection = !isInCollection;
        } catch (err) {
            error = err.message;
        }
    }

    function handleEdit() {
        goto(`/accessoires/${accessoireId}/edit`);
    }

    function handleBack() {
        goto('/accessoires');
    }
</script>

<div class="accessoire-detail-container">
    <button class="button back-button" on:click={handleBack}>
        <i class="bi bi-arrow-left"></i>
        Retour
    </button>

    {#if loading}
        <div class="loading">Chargement de l'accessoire...</div>
    {:else if error}
        <div class="error">{error}</div>
    {:else if accessoire}
        <div class="accessoire-detail-card">
            <h1>{accessoire.nom}</h1>
            
            <div class="accessoire-meta">
                <span class="console">{accessoire.console}</span>
                <span class="type">{accessoire.type}</span>
            </div>

            <p class="description">{accessoire.description}</p>

            <div class="info-grid">
                <div class="info-item">
                    <strong>Fabricant:</strong>
                    <span>{accessoire.fabricant || 'Non spécifié'}</span>
                </div>
                <div class="info-item">
                    <strong>Année de sortie:</strong>
                    <span>{accessoire.annee || 'Non spécifiée'}</span>
                </div>
                <div class="info-item">
                    <strong>État:</strong>
                    <span>{accessoire.etat || 'Non spécifié'}</span>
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
.accessoire-detail-container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;
}

.back-button {
    margin-bottom: 2rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.accessoire-detail-card {
    background: var(--background-secondary);
    border-radius: 12px;
    padding: 2rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);

    h1 {
        margin: 0 0 1rem;
        color: var(--text-primary);
        font-size: 2rem;
    }
}

.accessoire-meta {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
    color: var(--text-accent);
    font-size: 0.9em;

    span {
        background: var(--background-primary);
        padding: 0.5rem 1rem;
        border-radius: 8px;
        font-weight: 600;
    }
}

.description {
    color: var(--text-secondary);
    margin-bottom: 2rem;
    line-height: 1.6;
    font-size: 1.1rem;
}

.info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
    padding: 1.5rem;
    background: var(--background-primary);
    border-radius: 8px;
}

.info-item {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    strong {
        color: var(--text-accent);
        font-size: 0.9em;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    span {
        color: var(--text-primary);
        font-size: 1.1em;
    }
}

.action-buttons {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 2px solid var(--border-color);

    .button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.8rem 1.5rem;
        font-weight: 600;
        border-radius: 8px;
        transition: all 0.3s ease;

        &:hover {
            transform: translateY(-2px);
        }

        &.danger {
            background: var(--danger);
            color: white;
            
            &:hover {
                background: var(--danger-hover);
            }
        }

        &.success {
            background: var(--success);
            color: white;
            
            &:hover {
                background: var(--success-hover);
            }
        }
    }
}

.loading, .error {
    text-align: center;
    padding: 2rem;
    color: var(--text-primary);
}

.error {
    color: var(--error);
    background: var(--error-bg);
    border-radius: 8px;
}

@media (max-width: 768px) {
    .accessoire-detail-card {
        padding: 1.5rem;
    }

    .action-buttons {
        flex-direction: column;
        
        .button {
            width: 100%;
            justify-content: center;
        }
    }

    .info-grid {
        grid-template-columns: 1fr;
        padding: 1rem;
    }
}
</style>