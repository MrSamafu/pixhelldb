<script>
    import { fetchAccessoires, addAccessoireToCollection } from '$lib/models/accessoires';
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import "../../styles/pages/accessoires.scss";

    let accessoires = [];
    let error = '';
    let loading = true;

    onMount(async () => {
        try {
            const fetchedAccessoires = await fetchAccessoires();
            if (fetchedAccessoires) {
                accessoires = fetchedAccessoires;
            }
        } catch (err) {
            error = err.message;
        } finally {
            loading = false;
        }
    });

    async function addToCollection(accessoireId) {
        try {
            await addAccessoireToCollection(accessoireId);
            // Rafraîchir la liste après ajout
            const fetchedAccessoires = await fetchAccessoires();
            if (fetchedAccessoires) {
                accessoires = fetchedAccessoires;
            }
        } catch (err) {
            error = err.message;
        }
    }

    function navigateToCreate() {
        goto('/accessoires/create');
    }

    function navigateToAccessoire(id) {
        goto(`/accessoires/${id}`);
    }
</script>

<div class="accessoires-container">
    <h1 class="page-title">🎮 Les Accessoires</h1>
    
    <div class="action-buttons">
        <button class="button" on:click={navigateToCreate}>
            <i class="bi bi-plus-circle"></i>
            Ajouter un accessoire
        </button>
    </div>

    {#if loading}
        <div class="loading">Chargement des accessoires...</div>
    {:else if error}
        <div class="error">{error}</div>
    {:else}
        <div class="accessoires-grid">
            {#each accessoires as accessoire (accessoire.id)}
                <div class="accessoire-card" on:click={() => navigateToAccessoire(accessoire.id)}>
                    <h2>{accessoire.nom}</h2>
                    <p class="description">{accessoire.description}</p>
                    <div class="accessoire-info">
                        <span class="console">{accessoire.console}</span>
                        <span class="type">{accessoire.type}</span>
                    </div>
                    <button 
                        class="add-button" 
                        on:click|stopPropagation={() => addToCollection(accessoire.id)}
                    >
                        <i class="bi bi-plus-circle"></i>
                        Ajouter à ma collection
                    </button>
                </div>
            {/each}
        </div>
    {/if}
</div>