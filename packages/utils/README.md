# @repo/utils

Shared utilities for the blueprint turborepo.

## PDF Generator

A flexible PDF generation utility that supports both Blueprint processor-based generation and custom HTML templates using Puppeteer.

### Features

- **Blueprint Mode**: Uses existing Blueprint processors for PDF generation
- **Custom Template Mode**: Direct HTML-to-PDF conversion using Puppeteer
- **Dynamic Viewport Configuration**: Customizable width, height, and device scale factor
- **Flexible Margins**: Configurable margins with fallback defaults
- **Header/Footer Support**: Custom header and footer templates
- **CSS Integration**: Automatic CSS loading and injection

### Usage

#### Blueprint Mode (Default)

```typescript
import { pdfGenerator } from "@repo/utils";

const pdfBuffer = await pdfGenerator({
    templatePath: "path/to/template.html",
    templateVariables: { name: "John", age: 30 },
    header: "<div>Custom Header</div>",
    footer: "<div>Custom Footer</div>",
    margin: {
        top: "20px",
        bottom: "20px",
        left: "20px",
        right: "20px"
    }
});
```

#### Custom Template Mode (Puppeteer)

```typescript
import { pdfGenerator } from "@repo/utils";

const pdfBuffer = await pdfGenerator({
    templatePath: "", // Not used for customTemplate
    templateVariables: {}, // Not used for customTemplate
    customTemplate: {
        html: "<html><body><h1>Custom HTML</h1></body></html>",
        headerTemplate: "<div>Custom Header</div>",
        footerTemplate: "<div>Custom Footer</div>",
        cssPath: "/path/to/styles.css",
        deviceScaleFactor: 5,
        pageRanges: "1-3",
        outputPath: "/path/to/save.pdf",
        viewport: {
            width: 1200,
            height: 800,
            deviceScaleFactor: 5
        }
    },
    margin: {
        top: "20px",
        bottom: "20px",
        left: "20px",
        right: "20px"
    },
    landscape: false
});
```

### Parameters

#### Top-level Parameters

- `templatePath`: Path to the HTML template file (Blueprint mode)
- `templateVariables`: Variables to inject into the template
- `contentFileName`: Optional filename for the generated PDF
- `header`: Custom header HTML (Blueprint mode)
- `footer`: Custom footer HTML (Blueprint mode)
- `margin`: PDF margins configuration
- `landscape`: Page orientation (default: false)

#### Custom Template Parameters

- `html`: Raw HTML content to convert
- `headerTemplate`: Custom header template HTML
- `footerTemplate`: Custom footer template HTML
- `cssPath`: Path to CSS file for styling
- `deviceScaleFactor`: PDF quality factor (default: 5)
- `pageRanges`: Specific page ranges to generate
- `outputPath`: Path to save the generated PDF
- `viewport`: Dynamic viewport configuration
  - `width`: Viewport width in pixels
  - `height`: Viewport height in pixels
  - `deviceScaleFactor`: Viewport-specific scale factor

### Viewport Configuration

The `viewport` parameter allows you to customize the rendering dimensions and quality:

```typescript
viewport: {
    width: 1200,        // Custom width for landscape layouts
    height: 800,        // Custom height for landscape layouts
    deviceScaleFactor: 5 // High quality rendering
}
```

**Default values** (if not specified):
- Width: 980px
- Height: 1000px
- Device Scale Factor: From `deviceScaleFactor` parameter or 5

### Examples

#### High-Quality Landscape PDF
```typescript
customTemplate: {
    html: landscapeHtml,
    viewport: {
        width: 1600,
        height: 900,
        deviceScaleFactor: 8
    },
    landscape: true
}
```

#### Standard Portrait PDF
```typescript
customTemplate: {
    html: portraitHtml,
    viewport: {
        width: 1000,
        height: 1200,
        deviceScaleFactor: 5
    }
}
```
