module.exports = {
    root: true,
    env: { node: true, es2022: true },
    parser: '@typescript-eslint/parser',
    parserOptions: { project: './tsconfig.json', sourceType: 'module' },
    plugins: ['@typescript-eslint', 'simple-import-sort', 'prettier'],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
        'plugin:prettier/recommended',
        'prettier'
    ],
    rules: {
        'prettier/prettier': 'error',
        'simple-import-sort/imports': 'error',
        'simple-import-sort/exports': 'error',
        '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
    settings: {
        'import/resolver': {
            typescript: {}
        }
    }
};
