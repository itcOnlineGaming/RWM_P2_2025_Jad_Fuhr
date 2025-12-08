import adapter from '@sveltejs/adapter-auto';
import path from 'path';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter(),
		alias: {
			// ensure alias resolves to the real packages folder on disk
			'@jadfuhr/level-progression': path.resolve(process.cwd(), 'packages/level-progression/src')
		}
	}
};

export default config;
