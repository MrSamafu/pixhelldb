<script>
    import { user, logout } from '$lib/stores/auth';
    import { goto } from '$app/navigation';
    import "../../styles/pages/profile.scss";

    async function handleLogout() {
        logout();
        goto('/login');
    }
</script>

<div class="profile-container">
    {#if $user}
        <div class="profile-card">
            <h2>Mon Profil</h2>
            <div class="profile-info">
                <div class="info-group">
                    <div class="info-label">Email:</div>
                    <div class="info-value">{$user.email}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Pseudo:</div>
                    <div class="info-value">{$user.pseudo}</div>
                </div>
            </div>
            <button class="button logout-button" on:click={handleLogout}>
                <i class="bi bi-box-arrow-right"></i>
                <span>Déconnexion</span>
            </button>
        </div>
    {:else}
        <p>Chargement du profil...</p>
    {/if}
</div>