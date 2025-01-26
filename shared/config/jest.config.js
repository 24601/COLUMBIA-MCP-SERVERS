/** @type {import('jest').Config} */
const config = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    verbose: true,
    transform: {
        '^.+\\.ts$': ['ts-jest', { useESM: true }]
    },
    moduleNameMapper: {
        '^(\\.{1,2}/.*)\\.js$': '$1'
    },
    extensionsToTreatAsEsm: ['.ts'],
    testMatch: [
        '**/tests/**/*.test.ts'
    ],
    setupFilesAfterEnv: ['./tests/setup.ts']
};

export default config;