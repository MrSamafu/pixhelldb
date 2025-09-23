<script>
    import { createAccessoire } from '$lib/models/accessoires';
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';

    let formData = {
        nom: '',
        description: '',
        console: '',
        type: '',
        fabricant: '',
        annee: new Date().getFullYear(),
        etat: 'Neuf'
    };
    
    let error = '';
    let loading = false;
    let consoles = [];
    let types = ['Manette', 'Cable', 'Alimentation', 'Adaptateur', 'Autre'];

    onMount(async () => {
        try {
            // Récupérer la liste des consoles pour le select
            const response = await fetch('http://141.95.159.41:3000/api/consoles', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            if (!response.ok) throw new Error('Erreur lors de la récupération des consoles');
            consoles = await response.json();
        } catch (err) {
            error = err.message;
        }
    });

    async function handleSubmit() {
        try {
            loading = true;
            error = '';

            if (!formData.nom || !formData.description || !formData.console || !formData.type) {
                throw new Error('Veuillez remplir tous les champs obligatoires');
            }

            const result = await createAccessoire(formData);
            if (result) {
                goto('/accessoires');
            }
        } catch (err) {
            error = err.message;
        } finally {
            loading = false;
        }
    }

    function handleCancel() {
        goto('/accessoires');
    }
</script>

<div class="create-accessoire-container">
    <h1>Ajouter un accessoire</h1>

    <form on:submit|preventDefault={handleSubmit} class="accessoire-form">
        <div class="form-group">
            <label for="nom">Nom de l'accessoire *</label>
            <input
                type="text"
                id="nom"
                bind:value={formData.nom}
                required
                placeholder="Ex: Manette DualShock"
            />
        </div>

        <div class="form-group">
            <label for="description">Description *</label>
            <textarea
                id="description"
                bind:value={formData.description}
                required
                rows="4"
                placeholder="Description de l'accessoire..."
            ></textarea>
        </div>

        <div class="form-row">
            <div class="form-group">
                <label for="console">Console *</label>
                <select id="console" bind:value={formData.console} required>
                    <option value="">Sélectionner une console</option>
                    {#each consoles as console}
                        <option value={console.id}>{console.nom}</option>
                    {/each}
                </select>
            </div>

            <div class="form-group">
                <label for="type">Type d'accessoire *</label>
                <select id="type" bind:value={formData.type} required>
                    <option value="">Sélectionner un type</option>
                    {#each types as type}
                        <option value={type}>{type}</option>
                    {/each}
                </select>
            </div>
        </div>

        <div class="form-row">
            <div class="form-group">
                <label for="fabricant">Fabricant</label>
                <input
                    type="text"
                    id="fabricant"
                    bind:value={formData.fabricant}
                    placeholder="Ex: Sony"
                />
            </div>

            <div class="form-group">
                <label for="annee">Année de sortie</label>
                <input
                    type="number"
                    id="annee"
                    bind:value={formData.annee}
                    min="1950"
                    max={new Date().getFullYear()}
                />
            </div>
        </div>

        <div class="form-group">
            <label for="etat">État</label>
            <select id="etat" bind:value={formData.etat}>
                <option value="Neuf">Neuf</option>
                <option value="Très bon">Très bon</option>
                <option value="Bon">Bon</option>
                <option value="Moyen">Moyen</option>
                <option value="Mauvais">Mauvais</option>
            </select>
        </div>

        {#if error}
            <div class="error-message">
                <i class="bi bi-exclamation-triangle"></i>
                {error}
            </div>
        {/if}

        <div class="form-actions">
            <button type="button" class="button secondary" on:click={handleCancel}>
                Annuler
            </button>
            <button type="submit" class="button primary" disabled={loading}>
                {loading ? 'Création...' : 'Créer l\'accessoire'}
            </button>
        </div>
    </form>
</div>

<style lang="scss">
.create-accessoire-container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;

    h1 {
        color: var(--text-primary);
        margin-bottom: 2rem;
        text-align: center;
        font-size: 2rem;
        text-transform: uppercase;
        letter-spacing: 2px;
    }
}

.accessoire-form {
    background: var(--background-secondary);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.form-group {
    margin-bottom: 1.5rem;
    width: 100%;

    label {
        display: block;
        margin-bottom: 0.5rem;
        color: var(--text-primary);
        font-weight: 600;
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    input, select, textarea {
        width: 100%;
        padding: 0.8rem 1rem;
        border: 2px solid var(--border-color);
        border-radius: 8px;
        background: var(--background-primary);
        color: var(--text-primary);
        font-size: 1rem;
        transition: all 0.3s ease;

        &:focus {
            outline: none;
            border-color: var(--accent-primary);
            box-shadow: 0 0 0 3px rgba(var(--accent-primary-rgb), 0.2);
        }

        &::placeholder {
            color: var(--text-secondary);
            opacity: 0.7;
        }
    }

    select {
        appearance: none;
        background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
        background-repeat: no-repeat;
        background-position: right 1rem center;
        background-size: 1em;
        padding-right: 2.5rem;
    }

    textarea {
        resize: vertical;
        min-height: 120px;
    }
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
}

.error-message {
    color: var(--error);
    margin: 1rem 0;
    padding: 1rem;
    border-radius: 8px;
    background: var(--error-bg);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;

    i {
        font-size: 1.2rem;
    }
}

.form-actions {
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
    margin-top: 2.5rem;
    padding-top: 1.5rem;
    border-top: 2px solid var(--border-color);

    button {
        padding: 0.8rem 2rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 1rem;
        transition: all 0.3s ease;
        
        &.secondary {
            background: var(--background-primary);
            color: var(--text-primary);
            border: 2px solid var(--border-color);

            &:hover {
                background: var(--background-hover);
                border-color: var(--text-primary);
            }
        }
        
        &.primary {
            background: var(--accent-primary);
            color: white;
            border: none;
            
            &:hover {
                background: var(--accent-secondary);
                transform: translateY(-1px);
            }
            
            &:disabled {
                opacity: 0.7;
                cursor: not-allowed;
                transform: none;
            }
        }
    }
}

@media (max-width: 768px) {
    .create-accessoire-container {
        padding: 0 0.5rem;

        h1 {
            font-size: 1.5rem;
        }
    }

    .accessoire-form {
        padding: 1.5rem;
    }

    .form-row {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .form-actions {
        flex-direction: column-reverse;
        
        button {
            width: 100%;
        }
    }
}
</style>