<script>
    import { onMount } from 'svelte';
    import { fetchConsoles } from '$lib/models/consoles';
    
    let consoles = [];

    onMount(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            location.href = '/login'; // Redirection si pas de session
            return;
        }
        consoles = await fetchConsoles();
    });
</script>

<h1>🎮 Les Consoles</h1>
<ul>
    {#each consoles as console}
        <li>{console.nom} - {console.description}</li>
    {/each}
</ul>
