import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Served from the root of caneridgestudio.com (GitHub Pages custom domain),
		// so no paths.base is needed.
		adapter: adapter()
	}
};

export default config;
