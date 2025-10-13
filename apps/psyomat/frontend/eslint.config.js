/** @type {import("eslint").Linter.Config} */
export default [
    {
        ignores: ["node_modules/", ".next/", "out/", "dist/"],
    },
    {
        rules: {
            "react/prop-types": "off",
        },
    },
];
