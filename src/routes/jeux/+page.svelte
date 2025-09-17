<script>
    import { onMount } from 'svelte';

    let jeux = [];

    onMount(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            location.href = '/login'; // Redirection si pas de session
            return;
        }
        const res = await fetch('http://localhost:3000/jeux', {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        jeux = await res.json();
    });
</script>

<h1>🎮 Les Jeux</h1>
<ul>
    {#each jeux as jeu}
        <li>{jeu.nom} - {jeu.description}</li>
    {/each}
</ul>
