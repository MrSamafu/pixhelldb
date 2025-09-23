<script>
    import { onMount } from 'svelte';
    import { fetchConsoles } from '$lib/models/consoles';
    import { goto } from '$app/navigation';
    
    let consoles = [];
    let filteredConsoles = [];
    let searchTerm = '';
    let isLoading = true;

    onMount(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            location.href = '/login';
            return;
        }
        
        try {
            consoles = await fetchConsoles();
            filteredConsoles = consoles;
        } catch (error) {
            console.error('Erreur lors du chargement des consoles:', error);
        } finally {
            isLoading = false;
        }
    });

    // Fonction de recherche
    function handleSearch() {
        if (!searchTerm.trim()) {
            filteredConsoles = consoles;
            console.log(filteredConsoles);
        } else {
            filteredConsoles = consoles.filter(console => 
                console.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                console.constructeur.toLowerCase().includes(searchTerm.toLowerCase()) ||
                console.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
    }

    // Réaction aux changements de recherche
    $: if (searchTerm !== undefined) {
        handleSearch();
    }

    // Navigation vers les détails d'une console
    function viewConsoleDetails(consoleId) {
        goto(`/consoles/${consoleId}`);
    }

    // Navigation vers le formulaire de création
    function createNewConsole() {
        goto('/consoles/create');
    }
</script>

<div class="consoles-container">
    <div class="header">
        <h1>🎮 Les Consoles</h1>
        <button class="btn-primary" on:click={createNewConsole}>
            ➕ Ajouter une console
        </button>
    </div>

    <!-- Barre de recherche -->
    <div class="search-container">
        <input
            type="text"
            bind:value={searchTerm}
            placeholder="Rechercher par nom, constructeur ou description..."
            class="search-input"
        />
    </div>

    {#if isLoading}
        <div class="loading">Chargement des consoles...</div>
    {:else if filteredConsoles.length === 0}
        <div class="no-results">
            {#if searchTerm}
                Aucune console trouvée pour "{searchTerm}"
            {:else}
                Aucune console disponible
            {/if}
        </div>
    {:else}
        <!-- Liste des consoles -->
        <div class="consoles-grid">
            {#each filteredConsoles as console}
                <div class="console-card" on:click={() => viewConsoleDetails(console.id)}>
                    <div class="console-image">
                        {#if console.image_url}
                            <img src={console.image_url} alt={console.nom} />
                        {:else}
                            <div class="no-image">🎮</div>
                        {/if}
                    </div>
                    <div class="console-info">
                        <h3>{console.nom}</h3>
                        <p class="constructeur">{console.constructeur} • {console.annee_sortie}</p>
                        <p class="description">{console.description}</p>
                    </div>
                </div>
            {/each}
        </div>
    {/if}
</div>

<style>
    .consoles-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
    }

    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 2rem;
        flex-wrap: wrap;
        gap: 1rem;
    }

    .header h1 {
        margin: 0;
        color: var(--color-primary);
    }

    .btn-primary {
        background: var(--color-primary);
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
        transition: background-color 0.3s ease;
    }

    .btn-primary:hover {
        background: var(--color-secondary);
    }

    .search-container {
        margin-bottom: 2rem;
        display: flex;
    }

    .search-input {
        width: 100%;
        padding: 1rem;
        border: 2px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s ease;
    }

    .search-input:focus {
        outline: none;
        border-color: var(--color-primary);
    }

    .loading, .no-results {
        text-align: center;
        padding: 3rem;
        color: #666;
        font-size: 1.1rem;
    }

    .consoles-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 1.5rem;
    }

    .console-card {
        background: white;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        cursor: pointer;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .console-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .console-image {
        height: 200px;
        background: #f5f5f5;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }

    .console-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .no-image {
        font-size: 3rem;
        color: #ccc;
    }

    .console-info {
        padding: 1.5rem;
    }

    .console-info h3 {
        margin: 0 0 0.5rem 0;
        color: var(--color-primary);
        font-size: 1.3rem;
    }

    .constructeur {
        color: var(--color-secondary);
        font-weight: bold;
        margin: 0 0 1rem 0;
        font-size: 0.9rem;
    }

    .description {
        color: #666;
        line-height: 1.5;
        margin: 0;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    @media (max-width: 768px) {
        .consoles-container {
            padding: 1rem;
        }

        .header {
            flex-direction: column;
            align-items: stretch;
        }

        .consoles-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
