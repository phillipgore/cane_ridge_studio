<script>
    let {
        label = '',
        name,
        tagline = '',
        description,
        status = '',
        url,
        cta = 'Learn More',
        audiences = [],
        image = '',
        imageAlt = ''
    } = $props();
</script>

<article class="product">
    {#if label}<p class="label">{label}</p>{/if}
    <h2>{name}</h2>
    {#if tagline}<p class="tagline">{tagline}</p>{/if}

    {#if image}
        <a href={url} class="shot">
            <img src={image} alt={imageAlt} width="2576" height="1449" />
        </a>
    {/if}

    {#if audiences.length}
        <p class="audiences">{audiences.join(' · ')}</p>
    {/if}

    <p class="description">{description}</p>

    {#if status}<p class="status">{status}</p>{/if}

    <div class="actions">
        <a class="button primary" href={url}>{cta}</a>
        <a class="button" href={url}>Visit {url.replace(/^https?:\/\//, '')}</a>
    </div>
</article>

<style>
    /* Note: html font-size is 62.5%, so 1rem = 10px */
    .product {
        color: #000;
        margin: 2.4rem 0 3.6rem;
        text-align: center;
    }
    .label {
        font-family: var(--font-script);
        color: var(--tertiary);
        font-size: 2.6rem;
        line-height: 1.2;
        margin: 0;
    }
    h2 {
        font-family: 'blackriverbold';
        font-weight: normal;
        font-size: clamp(3.6rem, 9vw, 4.8rem);
        line-height: 1.1;
        /* blackriverbold's lowercase glyphs are the caps style (same as the header subtitle) */
        text-transform: lowercase;
        letter-spacing: 0.02em;
        margin: 0 0 3.2rem;
        color: var(--secondary);
    }
    /* Screenshot breaks out of the narrow 66ch <main> column, as in the mockup */
    .shot {
        display: block;
        position: relative;
        width: min(120rem, calc(100vw - 4rem));
        left: 50%;
        transform: translateX(-50%);
        margin-bottom: 2.4rem;
    }
    .shot img {
        display: block;
        width: 100%;
        height: auto;
        box-shadow: 0 0.2rem 1.2rem rgba(0, 0, 0, 0.35);
    }
    .audiences,
    .status {
        text-transform: uppercase;
        font-size: 1.7rem;
        line-height: 1.6;
        color: var(--tertiary);
        margin: 0;
    }
    /* Breaks out of the 66ch <main> column so the text wraps after "Outline it." at desktop widths */
    .description {
        position: relative;
        left: 50%;
        transform: translateX(-50%);
        width: min(74rem, calc(100vw - 4rem));
        font-size: 1.8rem;
        line-height: 1.8;
        margin: 0.4rem 0;
    }
    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 2.4rem;
        justify-content: center;
        margin-top: 3.6rem;
    }
    .button {
        font-size: 1.7rem;
        font-weight: 600;
        line-height: 1;
        padding: 1.5rem 1.6rem;
        color: #fff;
        background: var(--tertiary);
        border-radius: 0.3rem;
        text-decoration: none;
        transition: background 0.2s;
    }
    .button.primary {
        background: var(--secondary);
        padding-inline: 2.8rem;
    }
    .button:hover,
    .button:focus-visible {
        background: var(--quaternary);
    }
</style>
