<script>
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { createConsole } from '$lib/models/consoles';

    let nom = '';
    let description = '';
    let image_url = '';
    let constructeur = '';
    let annee_sortie = '';
    let id_reference = '';
    let error = '';
    let isLoading = false;

    onMount(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            location.href = '/login';
            return;
        }
    });

    // Validation du formulaire
    function validateForm() {
        if (!nom.trim()) {
            throw new Error('Le nom de la console est requis');
        }
        if (!description.trim()) {
            throw new Error('La description est requise');
        }
        if (!constructeur.trim()) {
            throw new Error('Le constructeur est requis');
        }
        if (!annee_sortie || annee_sortie < 1900 || annee_sortie > new Date().getFullYear() + 5) {
            throw new Error('L\'année de sortie doit être valide');
        }
    }

    async function handleSubmit() {
        try {
            isLoading = true;
            error = '';

            // Validation
            validateForm();

            // Préparation des données
            const consoleData = {
                nom: nom.trim(),
                description: description.trim(),
                image_url: image_url.trim() || null,
                constructeur: constructeur.trim(),
                annee_sortie: parseInt(annee_sortie),
                id_reference: id_reference.trim() || null
            };

            // Création de la console
            const result = await createConsole(consoleData);
            
            if (result) {
                // Redirection vers la liste des consoles
                goto('/consoles');
            } else {
                throw new Error('Erreur lors de la création de la console');
            }

        } catch (err) {
            error = err.message;
        } finally {
            isLoading = false;
        }
    }

    function goBack() {
        goto('/consoles');
    }
</script>

<div class="create-console-container">
    <div class="header">
        <button class="btn-back" on:click={goBack}>
            ← Retour aux consoles
        </button>
        <h1>➕ Créer une nouvelle console</h1>
    </div>

    <div class="form-container">
        <form on:submit|preventDefault={handleSubmit} class="console-form">
            <div class="form-grid">
                <div class="form-group">
                    <label for="nom">Nom de la console *</label>
                    <input
                        type="text"
                        id="nom"
                        bind:value={nom}
                        placeholder="Ex: PlayStation 5"
                        required
                        class="form-input"
                    />
                </div>

                <div class="form-group">
                    <label for="constructeur">Constructeur *</label>
                    <input
                        type="text"
                        id="constructeur"
                        bind:value={constructeur}
                        placeholder="Ex: Sony"
                        required
                        class="form-input"
                    />
                </div>

                <div class="form-group">
                    <label for="annee_sortie">Année de sortie *</label>
                    <input
                        type="number"
                        id="annee_sortie"
                        bind:value={annee_sortie}
                        placeholder="Ex: 2020"
                        min="1900"
                        max={new Date().getFullYear() + 5}
                        required
                        class="form-input"
                    />
                </div>

                <div class="form-group">
                    <label for="id_reference">Référence (optionnel)</label>
                    <input
                        type="text"
                        id="id_reference"
                        bind:value={id_reference}
                        placeholder="Ex: CFI-1000A"
                        class="form-input"
                    />
                </div>
            </div>

            <div class="form-group full-width">
                <label for="image_url">URL de l'image (optionnel)</label>
                <input
                    type="url"
                    id="image_url"
                    bind:value={image_url}
                    placeholder="https://exemple.com/image.jpg"
                    class="form-input"
                />
            </div>

            <div class="form-group full-width">
                <label for="description">Description *</label>
                <textarea
                    id="description"
                    bind:value={description}
                    placeholder="Décrivez la console, ses caractéristiques, son histoire..."
                    required
                    rows="6"
                    class="form-textarea"
                ></textarea>
            </div>

            {#if error}
                <div class="error-message">
                    ⚠️ {error}
                </div>
            {/if}

            <div class="form-actions">
                <button type="button" class="btn-secondary" on:click={goBack} disabled={isLoading}>
                    Annuler
                </button>
                <button type="submit" class="btn-primary" disabled={isLoading}>
                    {#if isLoading}
                        Création en cours...
                    {:else}
                        ✅ Créer la console
                    {/if}
                </button>
            </div>
        </form>

        <!-- Aperçu de la console -->
        {#if nom || constructeur || annee_sortie}
            <div class="preview-section">
                <h3>Aperçu</h3>
                <div class="console-preview">
                    <div class="preview-image">
                        {#if image_url}
                            <img src={image_url} alt="Aperçu" on:error={() => image_url = ''} />
                        {:else}
                            <div class="no-image">🎮</div>
                        {/if}
                    </div>
                    <div class="preview-info">
                        <h4>{nom || 'Nom de la console'}</h4>
                        <p class="preview-constructor">
                            {constructeur || 'Constructeur'} • {annee_sortie || 'Année'}
                        </p>
                        <p class="preview-description">
                            {description || 'Description de la console...'}
                        </p>
                    </div>
                </div>
            </div>
        {/if}
    </div>
</div>

<style>
    .create-console-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
    }

    .header {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 2rem;
    }

    .btn-back {
        background: #6c757d;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: background-color 0.3s ease;
    }

    .btn-back:hover {
        background: #5a6268;
    }

    .header h1 {
        margin: 0;
        color: var(--color-primary);
        font-size: 2rem;
    }

    .form-container {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 3rem;
        align-items: start;
    }

    .console-form {
        background: white;
        padding: 2rem;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1.5rem;
        margin-bottom: 1.5rem;
    }

    .form-group {
        display: flex;
        flex-direction: column;
    }

    .full-width {
        grid-column: 1 / -1;
    }

    .form-group label {
        color: var(--color-secondary);
        font-weight: 600;
        margin-bottom: 0.5rem;
        font-size: 0.9rem;
    }

    .form-input, .form-textarea {
        padding: 0.75rem;
        border: 2px solid #e9ecef;
        border-radius: 8px;
        font-size: 1rem;
        transition: border-color 0.3s ease;
    }

    .form-input:focus, .form-textarea:focus {
        outline: none;
        border-color: var(--color-primary);
    }

    .form-textarea {
        resize: vertical;
        min-height: 120px;
        font-family: inherit;
    }

    .error-message {
        background: #f8d7da;
        color: #721c24;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1.5rem;
        border: 1px solid #f5c6cb;
    }

    .form-actions {
        display: flex;
        gap: 1rem;
        justify-content: flex-end;
    }

    .btn-primary, .btn-secondary {
        padding: 0.75rem 1.5rem;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: bold;
        transition: all 0.3s ease;
        min-width: 120px;
    }

    .btn-primary {
        background: var(--color-primary);
        color: white;
    }

    .btn-primary:hover:not(:disabled) {
        background: var(--color-secondary);
    }

    .btn-secondary {
        background: #6c757d;
        color: white;
    }

    .btn-secondary:hover:not(:disabled) {
        background: #5a6268;
    }

    .btn-primary:disabled, .btn-secondary:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    .preview-section {
        background: white;
        padding: 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        position: sticky;
        top: 2rem;
    }

    .preview-section h3 {
        margin: 0 0 1rem 0;
        color: var(--color-primary);
        font-size: 1.2rem;
    }

    .console-preview {
        border: 2px dashed #dee2e6;
        border-radius: 8px;
        padding: 1rem;
    }

    .preview-image {
        height: 150px;
        background: #f8f9fa;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 1rem;
        overflow: hidden;
    }

    .preview-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .no-image {
        font-size: 2rem;
        color: #dee2e6;
    }

    .preview-info h4 {
        margin: 0 0 0.5rem 0;
        color: var(--color-primary);
    }

    .preview-constructor {
        color: var(--color-secondary);
        font-weight: bold;
        margin: 0 0 0.5rem 0;
        font-size: 0.9rem;
    }

    .preview-description {
        color: #666;
        line-height: 1.4;
        margin: 0;
        font-size: 0.9rem;
    }

    @media (max-width: 768px) {
        .create-console-container {
            padding: 1rem;
        }

        .header {
            flex-direction: column;
            align-items: flex-start;
        }

        .header h1 {
            font-size: 1.5rem;
        }

        .form-container {
            grid-template-columns: 1fr;
            gap: 2rem;
        }

        .form-grid {
            grid-template-columns: 1fr;
        }

        .form-actions {
            flex-direction: column;
        }

        .preview-section {
            position: static;
        }
    }
</style>
