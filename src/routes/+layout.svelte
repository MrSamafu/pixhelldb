<script>
	import '../app.css';
	import "../styles/main.scss";
	import "../styles/layout.css";
	let { children } = $props();
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { user, isLoggedIn } from '$lib/stores/auth';

	onMount(async () => {
		const token = localStorage.getItem('token');
		const email = localStorage.getItem('email');
		if (!token || !email) {
			// Redirige vers /login sauf si déjà sur /login ou /register
			const currentPath = $page.url.pathname;
			if (currentPath !== '/login' && currentPath !== '/register') {
				goto('/login');
			}
		} else {
			try {
				await isLoggedIn(email, token);
			} catch (error) {
				console.error('Token validation failed:', error);
				const currentPath = $page.url.pathname;
				if (currentPath !== '/login' && currentPath !== '/register') {
					goto('/login');
				}
			}
		}
	});

	function navigate(event) {
        const link = event.currentTarget.getAttribute('data-link');
        if (link) {
            goto(link); // Utilisation de la navigation SvelteKit
        }
    }

</script>
<header class="header">
    {#if $user}
        <button class="button header-button header-button-left" onclick={navigate} data-link="/" aria-label="Menu" title="Menu">
            <i class="bi bi-house"></i>
            <span>Menu</span>
        </button>
    {:else}
        <button class="button header-button header-button-left" onclick={navigate} data-link="/login" aria-label="Connexion" title="Connexion">
            <i class="bi bi-box-arrow-in-right"></i>
            <span>Connexion</span>
        </button>
    {/if}
    
    <h1 class="header-title">PixhellDB</h1>
    
    {#if $user}
        <button class="button header-button header-button-right" onclick={navigate} data-link="/profile" aria-label="Mon Profil" title="Mon Profil">
            <i class="bi bi-person"></i>
            <span>Mon Profil</span>
        </button>
    {:else}
        <button class="button header-button header-button-right" onclick={navigate} data-link="/register" aria-label="Inscription" title="Inscription">
            <i class="bi bi-person-plus"></i>
            <span>Inscription</span>
        </button>
    {/if}
</header>
{@render children()}
