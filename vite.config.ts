import react from '@vitejs/plugin-react';
import * as path from 'path';

import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			'@/components': path.resolve(__dirname, './src/components'),
			'@/utils': path.resolve(__dirname, './src/utils'),
			'@': path.resolve(__dirname, './src'),
		},
	},
	build: {
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('node_modules')) {
						if (id.includes('chart.js')) {
							return 'chartjs';
						} else {
							return 'vendor';
						}
					}
				},
			},
		},
	},
});
