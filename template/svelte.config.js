import adapter from '@sveltejs/adapter-auto';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter(),
		alias: {
			'@jadfuhr/level-progression': './packages/level-progression/src'
		}
	}
};

export default config;
