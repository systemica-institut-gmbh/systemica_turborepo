const { resolve } = require("node:path");

const project = resolve(process.cwd(), "tsconfig.json");

/** @type {import("eslint").Linter.Config} */
module.exports = {
    extends: [
        "eslint:recommended",
        "prettier",
        require.resolve("@vercel/style-guide/eslint/next"),
        "turbo",
        "plugin:react/recommended",
        "plugin:react-hooks/recommended",
        "plugin:@typescript-eslint/recommended",
    ],
    globals: {
        React: true,
        JSX: true,
    },
    env: {
        node: true,
        browser: true,
    },
    plugins: ["only-warn", "import"],
    settings: {
        "import/resolver": {
            typescript: {
                project,
            },
        },
    },
    rules: {
        "no-extra-boolean-cast": "off",
        "react/prop-types": "off",
        "react/jsx-no-undef": [2, { allowGlobals: true }],
        "react/jsx-no-comment-textnodes": 2,
        "react/jsx-no-duplicate-props": 2,
        "react-hooks/exhaustive-deps": 2,
        "react/jsx-curly-brace-presence": [
            2,
            {
                props: "always",
                children: "never",
                propElementValues: "always",
            },
        ],
        "import/no-named-as-default": 0,
        "import/namespace": 0,
        "import/default": 0,
        "import/order": [
            "error",
            {
                groups: ["builtin", "external", "internal"],
                pathGroups: [
                    {
                        // react and next imports
                        pattern: "{react,react-dom,next,next/**}",
                        group: "external",
                        position: "before",
                    },
                ],
                pathGroupsExcludedImportTypes: ["react"],
                "newlines-between": "always",
            },
        ],
    },
    ignorePatterns: [
        // Ignore dotfiles
        ".*.js",
        "node_modules/",
    ],
    overrides: [{ files: ["*.js?(x)", "*.ts?(x)"] }],
};
