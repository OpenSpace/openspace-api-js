import { tsLint } from '@openspace/shared-configs/eslint';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'dist/',
      'node_modules/',
      'examples/',
      'script/',
      'src/types/generated/',
      'eslint.config.mjs'
    ]
  },
  {
    files: ['src/**/*.ts', 'rollup.config.ts'],
    extends: [tsLint]
  }
);
