<script>
	import '../app.css';
	import "../styles/main.scss";
	let { children } = $props();
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	let isConnected = $state(false);
	onMount(() => {
		const token = localStorage.getItem('token');
		if (!token) {
			isConnected = false; // Redirection si pas de session
		} else {
			isConnected = true; // L'utilisateur est connecté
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
	{#if isConnected}
	<button class="profil" onclick={navigate} data-link="/" aria-label="home">
		<i class="bi bi-house"></i>
	</button>
	{:else}
		<button class="profil" onclick={navigate} data-link="/register" aria-label="register">
			<i class="bi bi-person-plus"></i>
		</button>
	{/if}
	<h1 class="main-title">PixhellDB</h1>
	{#if isConnected}
		<button class="profil" onclick={navigate} data-link="/logout" aria-label="logout">
			<i class="bi bi-box-arrow-right"></i>
		</button>
	{:else}
		<button class="profil" onclick={navigate} data-link="/login" aria-label="login">
			<i class="bi bi-box-arrow-in-right"></i>
		</button>
	{/if}
</header>
{@render children()}
