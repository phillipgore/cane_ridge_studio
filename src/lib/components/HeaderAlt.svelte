<header>
    <div class="title-container">
        <div class="title-line one"></div>
        <div class="title-line two"></div>
        <div class="title" data-text="Cane Ridge">
            Cane Ridge
        </div>
        <div class="title-line three"></div>
        <div class="title-line four"></div>
    </div>
    <div class="subtitle">Studio</div>
</header>

<style>
    header {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: gray;
        font-size: 12.5rem; /* all other measurements scale from this */

        padding: 0.4em 0em .25em;

        background-image: 
            linear-gradient(rgba(26, 2, 2, 0.4), rgba(26, 2, 2, 0.4)),
            url("/brick-seamless.jpg");
        background-repeat: repeat; /* Default behavior, tiles in both directions */
        background-size: 2.4em 2.4em; /* Optional: controls the size of each tile */
    }

    .title-container {
        display: inline-block;
    }

    .title {
        font-family: blackriverbold;
        word-spacing: -0.2em;
        text-align: center;
        line-height: 1.4;

        background: linear-gradient(0deg, #730000, #FF0000);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;

        position: relative;
        z-index: 10;

        filter: drop-shadow(0.024em 0.008em 0em #E5D073)
                drop-shadow(0.04em 0.016em 0em #000000);
    }

    .title::after {
        content: attr(data-text);
        position: absolute;
        z-index: 5;
        inset: 0;
        -webkit-text-stroke: 0.016em #ffffff;
    }

    .title-line {
        height: 0.024em;
        background-color: #E5D073;
        filter: drop-shadow(0.04em 0.016em 0em #000000);
    }

    .title-line.one {
        margin-bottom: 0.088em;
    }

    .title-line.two {
        margin-bottom: -0.272em;
    }

    .title-line.three {
        margin-top: -0.232em;
        margin-bottom: 0.088em;

    }

    .subtitle {
        display: inline-block;
        font-family: yellowtail;
        font-size: 50%; /* every em below scales from this value */
        text-align: center;
        line-height: 1;
        margin-top: 0.32em; /* em here = 50% of header size */

        color: #E5D073;
        filter: drop-shadow(0.032em 0.032em 0em #000000);
    }
</style>