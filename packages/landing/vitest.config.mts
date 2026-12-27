import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'next/font/google': fileURLToPath(
        new URL('./src/test-stubs/next-font-google.ts', import.meta.url),
      ),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      // Every source file counts, so a file with no test still shows up.
      // src/exhibit is vendored and intentionally untested.
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/content/**',
        'src/exhibit/**',
        'src/**/__tests__/**',
        'src/**/*.d.ts',
        'next-env.d.ts',
      ],
      thresholds: {
        statements: 80,
        branches: 80,
        functions: 80,
        lines: 80,
      },
    },
  },
});
