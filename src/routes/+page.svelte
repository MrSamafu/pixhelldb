<script>
    import "../styles/pages/home.scss";
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';
    import { user } from '$lib/stores/auth';

    onMount(async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            location.href = '/login'; // Redirection si pas de session
            return;
        }
    });

    function navigate(event) {
        const link = event.currentTarget.getAttribute('data-link');
        if (link) {
            goto(link); // Utilisation de la navigation SvelteKit
        }
    }

</script>

<div class="menu-container">
    <div class="menu-grid">
        <button class="button menu-button" data-link="/jeux" onclick={navigate}>Jeux</button>
        <button class="button menu-button" data-link="/consoles" onclick={navigate}>Consoles</button>
        <button class="button menu-button" data-link="/accessoires" onclick={navigate}>Accessoires</button>
        <button class="button menu-button" data-link="/macollection" onclick={navigate}>Ma collection</button>
        <button class="button menu-button" data-link="/references" onclick={navigate}>Références</button>
        {#if $user}
            <button class="button menu-button" data-link="/profile" onclick={navigate}>Mon Profil</button>
        {:else}
            <button class="button menu-button" data-link="/register" onclick={navigate}>Inscription</button>
        {/if}
    </div>
</div>