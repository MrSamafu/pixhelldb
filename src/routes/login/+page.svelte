<script>
	import { login } from '$lib/stores/auth';
	import { goto } from '$app/navigation';

	let email = '';
	let password = '';
	let error = '';
	let loginSuccess = false;

	async function handleLogin() {
		console.log('Login attempt with:', { email, password });
		try {
			await login(email, password);
			loginSuccess = true;
			setTimeout(() => { goto('/'); }, 1200); // Redirection SvelteKit après affichage succès
		} catch (err) {
			error = err.message;
		}
	}
</script>
<div class="container d-flex flex-column align-items-center justify-content-center" style="min-height: 80vh;">
	<div class="card" style="max-width: 400px; width: 100%;">
		<h1 class="text-center mb-2">Connexion</h1>
		<form on:submit|preventDefault={handleLogin} class="d-flex flex-column gap-2">
			<input type="email" bind:value={email} placeholder="Email" required class="mb-2" />
			<input type="password" bind:value={password} placeholder="Mot de passe" required class="mb-2" />
			<button type="submit" class="w-100">Se connecter</button>
			{#if loginSuccess}
				<div class="alert alert-success mt-2">Connexion réussie ! Redirection...</div>
			{/if}
			{#if error}
				<div class="alert alert-danger mt-2">{error}</div>
			{/if}
		</form>
	</div>
</div>

