<script>
    import '../app.css';
    import Header from '$lib/components/Header.svelte';
    import HeaderAlt from '../lib/components/HeaderAlt.svelte';

    let { children } = $props();
</script>

<Header />
<main>
    {@render children()}
</main>
