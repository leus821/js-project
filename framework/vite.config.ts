import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	server: {
		host: '127.0.0.1',
	},
	plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
	test: {
		environment: 'jsdom',
		setupFiles: './src/setupTests.ts',
		include: ['src/**/*.test.tsx', 'src/**/*.test.ts'],
		clearMocks: true,
		restoreMocks: true,
	},
});
