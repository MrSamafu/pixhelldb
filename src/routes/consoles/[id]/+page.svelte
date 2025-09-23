<script>
    import { onMount } from 'svelte';
    import { page } from '$app/stores';
    import { goto } from '$app/navigation';
    
    let console = null;
    let isLoading = true;
    let error = null;

    onMount(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            location.href = '/login';
            return;
        }

        const consoleId = $page.params.id;
        
        try {
            const res = await fetch(`http://141.95.159.41:3000/api/consoles/${consoleId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!res.ok) {
                throw new Error('Console non trouvée');
            }

            console = await res.json();
        } catch (err) {
            error = err.message;
        } finally {
            isLoading = false;
        }
    });

    function goBack() {
        goto('/consoles');
    }
</script>

<div class="console-details-container">
    {#if isLoading}
        <div class="loading">Chargement des détails...</div>
    {:else if error}
        <div class="error">
            <h2>Erreur</h2>
            <p>{error}</p>
            <button class="btn-secondary" on:click={goBack}>
                ← Retour aux consoles
            </button>
        </div>
    {:else if console}
        <div class="console-details">
            <div class="header">
                <button class="btn-back" on:click={goBack}>
                    ← Retour
                </button>
                <h1>{console.nom}</h1>
            </div>

            <div class="console-content">
                <div class="console-image-large">
                    {#if console.image_url}
                        <img src={console.image_url} alt={console.nom} />
                    {:else}
                        <div class="no-image-large">🎮</div>
                    {/if}
                </div>

                <div class="console-info-detailed">
                    <div class="info-section">
                        <h3>Informations générales</h3>
                        <div class="info-grid">
                            <div class="info-item">
                                <strong>Constructeur:</strong>
                                <span>{console.constructeur}</span>
                            </div>
                            <div class="info-item">
                                <strong>Année de sortie:</strong>
                                <span>{console.annee_sortie}</span>
                            </div>
                            {#if console.id_reference}
                                <div class="info-item">
                                    <strong>Référence:</strong>
                                    <span>{console.id_reference}</span>
                                </div>
                            {/if}
                        </div>
                    </div>

                    <div class="info-section">
                        <h3>Description</h3>
                        <p class="description-full">{console.description}</p>
                    </div>

                    <div class="actions">
                        <button class="btn-primary">
                            ⭐ Ajouter à ma collection
                        </button>
                        <button class="btn-secondary">
                            ✏️ Modifier
                        </button>
                    </div>
                </div>
            </div>
        </div>
    {/if}
</div>

<style>
    .console-details-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
    }

    .loading, .error {
        text-align: center;
        padding: 3rem;
    }

    .error h2 {
        color: #e74c3c;
        margin-bottom: 1rem;
    }

    .header {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 2rem;
    }

    .btn-back {
        background: #6c757d;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: background-color 0.3s ease;
    }

    .btn-back:hover {
        background: #5a6268;
    }

    .header h1 {
        margin: 0;
        color: var(--color-primary);
        font-size: 2.5rem;
    }

    .console-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 3rem;
        align-items: start;
    }

    .console-image-large {
        background: #f8f9fa;
        border-radius: 12px;
        overflow: hidden;
        aspect-ratio: 4/3;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .console-image-large img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .no-image-large {
        font-size: 6rem;
        color: #dee2e6;
    }

    .console-info-detailed {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }

    .info-section h3 {
        color: var(--color-primary);
        margin-bottom: 1rem;
        font-size: 1.3rem;
        border-bottom: 2px solid var(--color-primary);
        padding-bottom: 0.5rem;
    }

    .info-grid {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .info-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.75rem;
        background: #f8f9fa;
        border-radius: 8px;
    }

    .info-item strong {
        color: var(--color-secondary);
        font-weight: 600;
    }

    .description-full {
        line-height: 1.6;
        color: #495057;
        font-size: 1.1rem;
        background: #f8f9fa;
        padding: 1.5rem;
        border-radius: 8px;
        margin: 0;
    }
    
    .info-section {
        color: #495057;
    }

    .actions {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
    }

    .btn-primary, .btn-secondary {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
        transition: all 0.3s ease;
        flex: 1;
        min-width: 150px;
    }

    .btn-primary {
        background: var(--color-primary);
        color: white;
    }

    .btn-primary:hover {
        background: var(--color-secondary);
    }

    .btn-secondary {
        background: #6c757d;
        color: white;
    }

    .btn-secondary:hover {
        background: #5a6268;
    }

    @media (max-width: 768px) {
        .console-details-container {
            padding: 1rem;
        }

        .header {
            flex-direction: column;
            align-items: flex-start;
        }

        .header h1 {
            font-size: 2rem;
        }

        .console-content {
            grid-template-columns: 1fr;
            gap: 2rem;
        }

        .actions {
            flex-direction: column;
        }

        .btn-primary, .btn-secondary {
            flex: none;
        }
    }
</style>
