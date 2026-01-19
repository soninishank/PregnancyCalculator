import js from "@eslint/js";
import reactPlugin from "eslint-plugin-react";

export default [
    js.configs.recommended,
    {
        ignores: ['.expo/**/*', 'node_modules/**/*'],
    },
    {
        files: ["**/*.js", "**/*.jsx", "**/*.mjs"],
        plugins: {
            react: reactPlugin,
        },
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
            globals: {
                console: "readonly",
                process: "readonly",
                setTimeout: "readonly",
                setInterval: "readonly",
                clearTimeout: "readonly",
                clearInterval: "readonly",
                fetch: "readonly",
                __dirname: "readonly",
                module: "readonly",
                require: "readonly",
                exports: "readonly",
                // Jest globals
                describe: "readonly",
                test: "readonly",
                expect: "readonly",
                it: "readonly",
                beforeEach: "readonly",
                afterEach: "readonly",
                beforeAll: "readonly",
                afterAll: "readonly",
                jest: "readonly",
            }
        },
        rules: {
            ...reactPlugin.configs.recommended.rules,
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",
            "no-console": "warn",
            "no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
        },
        settings: {
            react: {
                version: "detect",
            },
        },
    }
];