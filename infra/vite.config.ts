import { defineConfig } from 'vitest/config';

export default defineConfig({
	server: {
		host: '127.0.0.1',
		open: '/auth.html',
	},
	test: {
		environment: 'jsdom',
		include: ['tests/**/*.test.ts'],
		clearMocks: true,
		restoreMocks: true,
	},
});
