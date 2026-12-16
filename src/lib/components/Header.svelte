<script>
    import { base } from '$app/paths';

    /**
     * @typedef {Object} Props
     * @property {string} [supertitle] Small text above the title; empty string hides it.
     * @property {string} [titleUpper] First line of the title.
     * @property {string} [titleLower] Second line of the title.
     * @property {string} [subtitle] Pill text below the title; empty string hides it.
     * @property {'center' | 'split'} [titleAlign] Mobile layout: centered, or upper-left / lower-right.
     * @property {'center' | 'left'} [supertitleAlign] Supertitle alignment.
     * @property {1 | 2 | 3 | 4 | 5 | 6 | null} [headingLevel] Render the title as h1–h6; null renders a div.
     * @property {string | null} [href] Link target for the title; null disables the link.
     */

    /** @type {Props} */
    let {
        supertitle = 'welcome to',
        titleUpper = 'Cane Ridge',
        titleLower = 'Studio',
        subtitle = 'Modern Tools ~ Ancient Path',
        titleAlign = 'center',
        supertitleAlign = 'center',
        headingLevel = null,
        href = `${base}/`
    } = $props();

    const titleTag = $derived(headingLevel ? `h${headingLevel}` : 'div');
    const centered = $derived(titleAlign === 'center');
</script>

{#snippet titleText()}
    <span class="old-time-title-upper" class:center={centered}>{titleUpper}</span>
    <span class="old-time-title-lower" class:center={centered}>{titleLower}</span>
{/snippet}

<header>
    <div class="old-time">
        {#if supertitle}
            <div class="old-time-supertitle" class:left={supertitleAlign === 'left'}>
                <div>{supertitle}</div>
            </div>
        {/if}
        <div class="old-time-title">
            <div class="old-time-lines" aria-hidden="true"></div>
            <svelte:element this={titleTag} class="old-time-title-text">
                {#if href}
                    <a {href} aria-label="{titleUpper} {titleLower} home">{@render titleText()}</a>
                {:else}
                    {@render titleText()}
                {/if}
            </svelte:element>
            <div class="old-time-lines" aria-hidden="true"></div>
        </div>
        {#if subtitle}
            <div class="old-time-subtitle">
                <div>{subtitle}</div>
            </div>
        {/if}
    </div>
</header>

<style>
    /* Base (mobile-first) styles */
    header {
        font-size: 6.8rem; /* MASTER SIZE (largest): the only value to change; everything scales from it */
        background-color: var(--quaternary);
        padding: 0.32143em 0.17857em 0.17857em 0.17857em; /* = 1.8rem 1rem 1rem 1rem when master is 5.6rem */
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .old-time {
        display: inline-block;
        font-family: blackriverbold;
        font-size: 0.85714em; /* mobile: 4.8 / 5.6 of the master size */
        text-align: center;

        .old-time-supertitle {
            text-align: center;
            margin: 0.0em auto 0.06em auto;

            div {
                font-size: 0.39em;
                -webkit-text-stroke: 0.0278em var(--tertiary);
                color: var(--primary);
            }

            &.left div {
                text-align: left;
                padding-left: 2.0em;
            }
        }

        .old-time-title {
            padding: 0.0em;
            margin: 0.0em;
            font-size: 1.0em;
            line-height: 1.2;
            color: var(--primary);
            letter-spacing: -0.02em;
            /* (Horizontal Offset / X-axis) (Vertical Offset / Y-axis) (Blur Radius) (Color) */
            text-shadow:    0.033em 0.0em 0.0em var(--secondary),
                            0.08em 0.0em 0.0em var(--tertiary),
                            /* Cardinal directions */
                            -0.06em 0.00em 0.00em var(--quaternary), /* LEFT */
                            0.15em 0.00em 0.00em var(--quaternary), /* RIGHT */
                            0.00em -0.06em 0.00em var(--quaternary), /* TOP */
                            0.00em 0.02em 0.00em var(--quaternary), /* BOTTOM */
                            /* Diagonal directions */
                            -0.06em -0.06em 0.00em var(--quaternary), /* TOP-LEFT */
                            0.15em -0.06em 0.00em var(--quaternary), /* TOP-RIGHT */
                            -0.06em  0.02em 0.00em var(--quaternary), /* BOTTOM-LEFT */
                            0.15em  0.02em 0.00em var(--quaternary); /* BOTTOM-RIGHT */

            /* Wrapper may be div or h1-h6: neutralise heading defaults so it looks identical */
            .old-time-title-text {
                font: inherit;
                word-spacing: -0.05em;
                margin: 0;
                padding: 0;

                a {
                    display: block;
                    color: inherit;
                    text-decoration: none;
                }
            }

            .old-time-title-upper {
                display: block;
                text-align: left;
            }

            .old-time-title-lower {
                display: block;
                text-align: right;
                padding-left: 1.5ch;
            }

            .old-time-title-upper.center,
            .old-time-title-lower.center {
                text-align: center;
                padding-left: unset;
            }

            /* Double rule: values are fractions of a 41-unit design grid */
            .old-time-lines {
                height: calc(1.5em / 41);
                border-top: calc(1em / 41) solid var(--tertiary);
                border-bottom: calc(1em / 41) solid var(--tertiary);

                &:first-child {
                    margin-bottom: -0.16666em;
                }

                &:last-child {
                    margin-top: -0.11904em;
                }
            }
        }

        .old-time-subtitle {
            text-align: center;
            margin: -.6em auto 0.0em auto;

            div {
                display: inline-block;
                text-align: center;
                font-size: 0.24em;
                color: var(--quaternary);
                background-color: var(--primary);
                border: 0.08135em solid var(--tertiary);
                padding: 0.0em 1.10em;
                border-radius: 1000px;
                text-transform: lowercase;
            }
        }
    }

    @media only screen and (min-width: 480px) {
        .old-time {
            font-size: 1em; /* full master size */

            .old-time-supertitle div {
                font-size: 0.43902em;
            }

            /* Title sits on one line regardless of titleAlign */
            .old-time-title .old-time-title-upper,
            .old-time-title .old-time-title-lower {
                display: unset;
                text-align: unset;
                padding-left: unset;
            }
        }
    }
</style>
