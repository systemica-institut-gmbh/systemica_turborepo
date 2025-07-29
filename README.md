# Systemica Components Integration - API Route Approach

## Overview

This project integrates Systemica components locally using a custom Next.js API route instead of external CDN links. This document explains why this approach was chosen and how it works.

## 🎯 Why API Route Approach?

### The Problem
Systemica components require access to multiple file types from the `packages/systemica-components/dist/` directory:
- JavaScript files (`components.esm.js`, lazy-loaded chunks)
- CSS files (`components.css`, `global.css`)
- Assets (SVG icons, images)
- Dependencies (FullCalendar, Swiper, Ionic CSS)

Next.js can only serve static files from the `public/` directory, but our components are in `packages/systemica-components/dist/` which is outside the public directory.

### The Solution
We created a custom API route `/api/systemica-components/[...path]` that acts as a virtual file server, making the components directory accessible via HTTP URLs.

## 🔧 How It Works

### 1. API Route Structure
```
/api/systemica-components/[...path]/route.ts
```

### 2. File Serving Logic
```typescript
// Serves files from packages/systemica-components/dist/
const packagePath = path.join(process.cwd(), "../../../packages/systemica-components/dist", filePath);

// Handles different file types
if (filePath.endsWith(".js")) {
    contentType = "application/javascript";
} else if (filePath.endsWith(".css")) {
    contentType = "text/css";
} else if (filePath.endsWith(".svg")) {
    contentType = "image/svg+xml";
}
```

### 3. URL Mapping
| Request URL | Served File |
|-------------|-------------|
| `/systemica-components/components/components.esm.js` | `packages/systemica-components/dist/components/components.esm.js` |
| `/systemica-components/components/components.css` | `packages/systemica-components/dist/components/components.css` |
| `/systemica-components/global/global.css` | `packages/systemica-components/src/global/global.css` |
| `/systemica-components/fullcalendar-common.css` | `node_modules/@fullcalendar/common/main.min.css` |

### 4. Next.js Rewrite Rule
```javascript
// next.config.mjs
rewrites: [
  {
    source: "/systemica-components/:path*",
    destination: "/api/systemica-components/:path*",
  },
]
```

## 📊 Alternative Approaches Comparison

| Approach | Pros | Cons | Why Not Chosen |
|----------|------|------|----------------|
| **API Route** ✅ | • Full local control<br>• No external dependencies<br>• Handles all file types<br>• Docker compatible | • Slight performance overhead<br>• More complex setup | **Chosen** - Best balance of functionality and control |
| **Copy to Public** | • Simple setup<br>• Direct file access | • File duplication<br>• Maintenance overhead<br>• Build complexity | ❌ Creates maintenance burden |
| **Direct Import** | • No additional setup | • Next.js limitations<br>• Can't serve external directories | ❌ Technically impossible |
| **External CDN** | • Simple setup<br>• No maintenance | • External dependency<br>• Availability risk<br>• Version control issues | ❌ Creates external dependencies |
| **Build-time Copy** | • Static files<br>• Good performance | • Doesn't handle dynamic assets<br>• Complex build process | ❌ Doesn't solve all use cases |

## 🚀 Benefits

### ✅ Advantages
1. **Complete Local Control**: All components served from your local packages
2. **Version Consistency**: Full control over component versions
3. **Customization**: Can modify components locally without affecting other projects
4. **Security**: No external dependencies or CDN risks
5. **Docker Ready**: Works seamlessly in containerized environments
6. **Asset Flexibility**: Handles all file types (JS, CSS, SVG, images)
7. **Dynamic Resolution**: Can serve files from multiple locations

### ⚠️ Considerations
1. **Performance Overhead**: Slight additional processing for file serving
2. **Complexity**: More setup required compared to CDN
3. **Maintenance**: Need to keep local packages updated

## 📁 File Structure

```
apps/systemicainstitutwebsite/frontend/
├── app/
│   ├── api/
│   │   └── systemica-components/
│   │       └── [...path]/
│   │           └── route.ts          # API route handler
│   ├── globals.css                   # CSS imports via API route
│   └── layout.tsx                    # JS imports via API route
├── next.config.mjs                   # Rewrite rules
└── declarations.d.ts                 # TypeScript declarations

packages/
└── systemica-components/
    ├── dist/                         # Built components
    │   ├── components/
    │   │   ├── components.esm.js
    │   │   └── components.css
    │   └── collection/
    │       └── assets/               # SVG icons, images
    └── src/
        └── global/
            └── global.css            # Global styles
```

## 🔄 How Components Load

### 1. CSS Loading
```css
/* globals.css */
@import url('/systemica-components/global/global.css');
@import url('/systemica-components/components/components.css');
@import url('/systemica-components/fullcalendar-common.css');
```

### 2. JavaScript Loading
```tsx
// layout.tsx
<Script
  type="module"
  src="/systemica-components/components/components.esm.js"
  strategy="beforeInteractive"
/>
```

### 3. Asset Loading
```tsx
// Components automatically load assets like:
<ion-icon src="/assets/icons/calendar.svg" />
```

## 🛠️ Setup Requirements

### 1. Build Systemica Components
```bash
cd packages/systemica-components
pnpm build
```

### 2. API Route Configuration
- Ensure `route.ts` handles all required file types
- Configure proper content types
- Handle nested imports (like `~@ionic/core/css/core.css`)

### 3. Next.js Configuration
- Add rewrite rules in `next.config.mjs`
- Configure TypeScript declarations

### 4. CSS Import Order
```css
/* 1. Third-party libraries */
@import url('/systemica-components/fullcalendar-*.css');
@import url('/systemica-components/swiper.css');

/* 2. Design system */
@import url('/systemica-components/global/global.css');
@import url('/systemica-components/components/components.css');

/* 3. Framework styles */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* 4. Custom overrides */
.MuiOutlinedInput-root.Mui-focused { ... }
```

## 🔍 Troubleshooting

### Common Issues
1. **404 Errors**: Check if files exist in `packages/systemica-components/dist/`
2. **TypeScript Errors**: Ensure `declarations.d.ts` includes all components
3. **Styling Issues**: Verify CSS import order and Material-UI overrides
4. **Asset Loading**: Check `window.stencil.assetPath` configuration

### Debug Steps
1. Check browser network tab for failed requests
2. Verify API route logs in terminal
3. Ensure systemica-components package is built
4. Check file paths in API route

## 📈 Performance Considerations

### Optimization Tips
1. **Caching**: Consider adding cache headers for static assets
2. **Compression**: Enable gzip compression for CSS/JS files
3. **CDN**: For production, consider serving static assets via CDN
4. **Bundle Analysis**: Monitor bundle sizes and optimize imports

## 🎯 Conclusion

The API route approach provides the best balance of functionality, control, and maintainability for integrating Systemica components locally. While it requires more initial setup, it eliminates external dependencies and provides complete control over the component ecosystem.

This approach ensures your application is self-contained, maintainable, and ready for production deployment across different environments.
