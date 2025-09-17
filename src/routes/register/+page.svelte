<script>
    import { register } from '$lib/stores/register';

    let email = '';
    let password = '';
    let confirmPassword = '';
    let username = '';
    let error = '';
    let isLoading = false;

    // Validation des champs
    function validateForm() {
        if (!email || !password || !confirmPassword || !username) {
            throw new Error('Tous les champs sont requis');
        }
        if (password !== confirmPassword) {
            throw new Error('Les mots de passe ne correspondent pas');
        }
        if (password.length < 6) {
            throw new Error('Le mot de passe doit contenir au moins 6 caractères');
        }
        if (!email.includes('@')) {
            throw new Error('Email invalide');
        }
    }

    async function handleRegister() {
        try {
            isLoading = true;
            error = '';

            // Validation du formulaire
            validateForm();

            // Appel à l'API pour l'inscription
            await register({
                email,
                password,
                username
            });

        } catch (err) {
            error = err.message;
        } finally {
            isLoading = false;
        }
    }
</script>

<div class="container d-flex flex-column align-items-center justify-content-center" style="min-height: 80vh;">
    <div class="card" style="max-width: 400px; width: 100%;">
        <h1 class="text-center mb-3">Inscription</h1>
        
        <form on:submit|preventDefault={handleRegister} class="d-flex flex-column gap-3">
            <div>
                <label for="username" class="mb-1">Nom d'utilisateur</label>
                <input
                    type="text"
                    id="username"
                    bind:value={username}
                    placeholder="Votre nom d'utilisateur"
                    class="w-100"
                    required
                />
            </div>

            <div>
                <label for="email" class="mb-1">Email</label>
                <input
                    type="email"
                    id="email"
                    bind:value={email}
                    placeholder="votre@email.com"
                    class="w-100"
                    required
                />
            </div>

            <div>
                <label for="password" class="mb-1">Mot de passe</label>
                <input
                    type="password"
                    id="password"
                    bind:value={password}
                    placeholder="Minimum 6 caractères"
                    class="w-100"
                    required
                />
            </div>

            <div>
                <label for="confirmPassword" class="mb-1">Confirmer le mot de passe</label>
                <input
                    type="password"
                    id="confirmPassword"
                    bind:value={confirmPassword}
                    placeholder="Confirmer votre mot de passe"
                    class="w-100"
                    required
                />
            </div>

            {#if error}
                <div class="alert alert-danger" role="alert">
                    {error}
                </div>
            {/if}

            <button type="submit" class="button w-100" disabled={isLoading}>
                {#if isLoading}
                    Inscription en cours...
                {/if}
                {#if !isLoading}
                    S'inscrire
                {/if}
            </button>

            <p class="text-center mt-2">
                Déjà inscrit ? <a href="/login">Se connecter</a>
            </p>
        </form>
    </div>
</div>

<style lang="scss">
    label {
        color: var(--color-text);
        font-size: 0.9em;
        margin-bottom: 0.5em;
        display: block;
    }

    input {
        margin-bottom: 0.5em;
    }

    a {
        color: var(--color-secondary);
        text-decoration: none;
        &:hover {
            color: var(--color-primary);
        }
    }
</style>