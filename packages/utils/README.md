# `@blueprint/utils`

Utilities module. This is a collection of utility functions and wrappers for external libraries.

## Heads up!
This is an internal module, and should **not** be published anywhere like NPM.
This module does **not** have a build step. Any usage needs to be done with a bundler, like Next.js(Webpack) or Vite, and transpiled on the consumer side.

### Usage with Next.js

`next.config.js` needs to specify this module to be transpiled.

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["@blueprint/utils"],
};

export default nextConfig;
```
