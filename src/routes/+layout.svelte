<script>
    import '../app.css';
    import Header from '$lib/components/Header.svelte';

    let { children } = $props();
</script>

<Header />
<main>
    {@render children()}
</main>
<footer>
    <p>© {new Date().getFullYear()} Cane Ridge Studio</p>
    <p><a href="mailto:hello@caneridgestudio.com">hello@caneridgestudio.com</a></p>
</footer>

<style>
    /* Grow to fill leftover height so the footer sits at the bottom */
    main {
        flex: 1 0 auto;
        width: 100%;
        box-sizing: border-box;
    }
    footer {
        text-align: center;
        padding: 2rem 1rem;
        font-size: 0.85rem;
        background-color: var(--quaternary);
        color: var(--primary);
    }
    footer p {
        margin: 0.25rem 0;
    }
    footer a {
        color: var(--tertiary);
    }
</style>
