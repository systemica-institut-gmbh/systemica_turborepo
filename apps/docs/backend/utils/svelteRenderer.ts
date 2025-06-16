import fs from "fs/promises";
import path from "path";

/**
 * Simplified Svelte template renderer for variables and loops only
 */
export const renderSvelteComponent = async (
    filePath: string,
    variables: any = {}
): Promise<{ html: string }> => {
    try {
        // Dynamically import Svelte compiler and esbuild
        const { compile } = await import('svelte/compiler');
        const { buildSync } = await import('esbuild');

        // Read the Svelte template file
        const content = await fs.readFile(filePath, "utf8");

        // Compile for server-side rendering
        const compiled = compile(content, {
            generate: 'server'
        });

        // Create temp file for compiled JS
        const tempDir = path.join(process.cwd(), 'temp');
        await fs.mkdir(tempDir, { recursive: true });
        const tempFile = path.join(tempDir, `svelte-${Date.now()}.js`);
        await fs.writeFile(tempFile, compiled.js.code);

        try {
            // Bundle with esbuild
            const bundleResult = buildSync({
                entryPoints: [tempFile],
                platform: 'node',
                format: 'cjs',
                bundle: true,
                write: false,
                external: ['svelte/internal/server'],
                logLevel: 'silent'
            });

            const bundledCode = bundleResult.outputFiles?.[0]?.text;
            if (!bundledCode) {
                throw new Error('Failed to bundle Svelte component');
            }

            // Minimal Svelte runtime - only what's needed for variables and loops
            const svelteRuntime = {
                // Stack operations for Svelte 5 rendering
                push: () => { },
                pop: () => { },

                // HTML escaping for security
                escape: (str: any) => String(str).replace(/[&<>"']/g, (match) => {
                    const escapeMap: any = {
                        '&': '&amp;',
                        '<': '&lt;',
                        '>': '&gt;',
                        '"': '&quot;',
                        "'": '&#39;'
                    };
                    return escapeMap[match];
                }),
                escape_html: (str: any) => String(str).replace(/[&<>"']/g, (match) => {
                    const escapeMap: any = {
                        '&': '&amp;',
                        '<': '&lt;',
                        '>': '&gt;',
                        '"': '&quot;',
                        "'": '&#39;'
                    };
                    return escapeMap[match];
                }),

                // Array handling for loops
                ensure_array_like: (array: any) => {
                    if (Array.isArray(array)) return array;
                    if (array == null) return [];
                    if (typeof array[Symbol.iterator] === 'function') return Array.from(array);
                    return [array];
                },

                // Loop helper for {#each}
                each: (items: any, fn: any) => {
                    if (!items) return '';
                    const arr = Array.isArray(items) ? items : [items];
                    return arr.map((item, index) => fn(item, index)).join('');
                },

                // Props handling (required by Svelte 5)
                bind_props: (props: any, bindings: any) => {
                    return { ...props, ...bindings };
                },
                rest_props: (props: any, exclude: string[]) => {
                    const result: any = {};
                    for (const [key, value] of Object.entries(props)) {
                        if (!exclude.includes(key)) {
                            result[key] = value;
                        }
                    }
                    return result;
                },

                // Basic utilities
                noop: () => { },
                identity: (x: any) => x
            };

            // Module execution context
            const moduleContext: any = { exports: {} };
            const requireFunc = (id: string) => {
                if (id === 'svelte/internal/server') {
                    return svelteRuntime;
                }
                return require(id);
            };

            // Execute the compiled component
            const globalContext = {
                module: moduleContext,
                exports: moduleContext.exports,
                require: requireFunc,
                console: console
            };

            const fn = new Function(...Object.keys(globalContext), bundledCode);
            fn(...Object.values(globalContext));

            // Run the component
            const component = moduleContext.exports.default || moduleContext.exports;
            if (typeof component === 'function') {
                let htmlOutput = '';
                const payload = {
                    out: '',
                    write: (html: string) => {
                        htmlOutput += html;
                    }
                };

                const result = component(payload, variables);
                return { html: htmlOutput || payload.out || result || '' };
            } else {
                throw new Error('Invalid Svelte component');
            }

        } finally {
            // Cleanup temp file
            try {
                await fs.unlink(tempFile);
            } catch (e) {
                // Ignore cleanup errors
            }
        }

    } catch (error) {
        console.error('Error rendering Svelte component:', error);
        throw error;
    }
};