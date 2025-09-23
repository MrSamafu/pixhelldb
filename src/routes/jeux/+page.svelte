<script>
    import { fetchJeux, addJeuToCollection } from '$lib/models/jeux';
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import "../../styles/pages/jeux.scss";

    let jeux = [];
    let error = '';
    let loading = true;

    onMount(async () => {
        try {
            const fetchedJeux = await fetchJeux();
            if (fetchedJeux) {
                jeux = fetchedJeux;
            }
        } catch (err) {
            error = err.message;
        } finally {
            loading = false;
        }
    });

    async function addToCollection(jeuId) {
        try {
            await addJeuToCollection(jeuId);
            // Rafraîchir la liste après ajout
            const fetchedJeux = await fetchJeux();
            if (fetchedJeux) {
                jeux = fetchedJeux;
            }
        } catch (err) {
            error = err.message;
        }
    }

    function navigateToCreate() {
        goto('/jeux/create');
    }

    function navigateToGame(id) {
        goto(`/jeux/${id}`);
    }
</script>

<div class="games-container">
    <h1 class="page-title">🎮 Les Jeux</h1>
    
    <div class="action-buttons">
        <button class="button" on:click={navigateToCreate}>
            <i class="bi bi-plus-circle"></i>
            Ajouter un jeu
        </button>
    </div>

    {#if loading}
        <div class="loading">Chargement des jeux...</div>
    {:else if error}
        <div class="error">{error}</div>
    {:else}
        <div class="games-grid">
            {#each jeux as jeu (jeu.id)}
                <div class="game-card" on:click={() => navigateToGame(jeu.id)}>
                    <h2>{jeu.nom}</h2>
                    <p class="description">{jeu.description}</p>
                    <div class="game-info">
                        <span class="console">{jeu.console}</span>
                        <span class="year">{jeu.annee}</span>
                    </div>
                    <button 
                        class="add-button" 
                        on:click|stopPropagation={() => addToCollection(jeu.id)}
                    >
                        Ajouter à ma collection
                    </button>
                </div>
            {/each}
        </div>
    {/if}
</div>
