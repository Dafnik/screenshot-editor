import {fileURLToPath, URL} from 'node:url';
import {defineConfig, lazyPlugins} from 'vite-plus';
import babel from '@rolldown/plugin-babel';
import react, {reactCompilerPreset} from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  lint: {
    jsPlugins: [{name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin'}],
    rules: {'vite-plus/prefer-vite-plus-imports': 'error'},
    options: {typeAware: true, typeCheck: true},
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
  fmt: {
    printWidth: 100,
    singleQuote: true,
    bracketSpacing: false,
    htmlWhitespaceSensitivity: 'ignore',
    sortPackageJson: false,
    sortTailwindcss: {},
    ignorePatterns: ['dist', 'node_modules', 'coverage', 'pnpm-lock.yaml'],
  },
  plugins: lazyPlugins(() => [
    react(),
    babel({
      presets: [reactCompilerPreset()],
    }),
    tailwindcss(),
  ]),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
