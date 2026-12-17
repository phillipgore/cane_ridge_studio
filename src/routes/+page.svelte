<script>
    import ProductFeature from '$lib/components/ProductFeature.svelte';

    const description =
        'Cane Ridge Studio builds tools and resources for people who handle God’s Word. Our first product, Expositor, helps you discern the structure of Scripture.';
</script>

<svelte:head>
    <title>Cane Ridge Studio</title>
    <meta name="description" content={description} />
    <meta property="og:title" content="Cane Ridge Studio" />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://caneridgestudio.com" />
</svelte:head>

<ProductFeature
    label="Our First Product"
    name="Expositor"
    description="Expositor allows you to focus on the text alone. Observe it. Divide it. Compare it. Outline it. Discern connections within it. And make notes along the way."
    audiences={['Preachers', 'Teachers', 'Leaders', 'Professors', 'Students']}
    status="Coming Soon · In Final Testing"
    url="https://expositor.app"
    cta="Join the Waitlist"
    image="/001-hero-study.jpg"
    imageAlt="Expositor showing the Sermon on the Mount divided into an introduction, points, transitions, and a conclusion"
/>

