# Systemica Kollegen

This is a Next.js application for Systemica Kollegen, built with the same header structure as rotter-kollegen.

## Getting Started

### Installation

```bash
# Install dependencies from the root of the turborepo
bun install
```

### Development

```bash
# Run the development server
bun dev
```

Open [http://localhost:3001](http://localhost:3001) with your browser to see the result.

### Build

```bash
# Build for production
bun run build

# Start production server
bun start
```

## Project Structure

```
systemica-kollegen/
├── app/                    # Next.js 15 App Router
│   ├── layout.tsx         # Root layout with header
│   ├── page.tsx           # Home page
│   └── styles/
│       └── globals.css    # Global styles and CSS variables
├── components/
│   ├── header/            # Header component
│   │   └── index.tsx
│   ├── glowing-dot.tsx    # Animated dot for active links
│   ├── hamburger-menu.tsx # Mobile menu icon
│   ├── logo.tsx           # Desktop logo
│   ├── logo2.tsx          # Scrolled state logo
│   └── logo3.tsx          # Mobile logo
├── config/
│   ├── nav.ts             # Navigation configuration
│   └── team-members.ts    # Team members data
├── utils/
│   └── typography.tsx     # Typography components
└── public/
    └── logo/              # Logo image files
```

## Header Features

The header is based on the rotter-kollegen implementation and includes:

### Dual Navigation System
- **Primary navbar**: Visible at page top with full logo
- **Secondary navbar**: Colored background that slides in when scrolling
- Smooth scroll-triggered transitions

### Responsive Design
- Desktop horizontal navigation with dropdowns
- Mobile hamburger menu with slide-out sheet
- Different logo sizes for different breakpoints

### Active State Indicators
- Animated underlines for navigation links
- Glowing dot indicator for special links (Contact, Booking)
- Active route detection with path matching

### Components Used
From `@repo/ui-shadcn`:
- Accordion (mobile menu expansion)
- Button (navigation, auth buttons)
- NavigationMenu (desktop dropdowns)
- Sheet (mobile slide-out menu)

## Configuration

### Navigation Links

Edit `config/nav.ts` to customize navigation:

```typescript
export const navigationLinks = [
    { title: "Team", url: "/team" },
    { title: "Leistungen", url: "/leistungen" },
    { title: "Terminvereinbarung", url: "/terminvereinbarung" },
    { title: "Kosten", url: "/kosten" },
    { title: "Standorte", url: "/standorte" },
    { title: "Kontakt", url: "/kontakt" },
];
```

### Team Members

Edit `config/team-members.ts` to add team members:

```typescript
export const teamMembers = [
    {
        id: "member-slug",
        name: "Member Name",
        // Add more fields as needed
    },
];
```

### Logo Files

Place your logo SVG files in `public/logo/`:
- `systemica-kollegen-white-logo.svg` - Main logo (desktop)
- `minilogo.svg` - Small logo for scrolled state
- Mobile uses the same logo as desktop at a smaller size

## Styling

### CSS Variables

The header uses CSS custom properties defined in `app/styles/globals.css`:

- `--primary`: Main brand color (#005859)
- `--primary-foreground`: Text color on primary background
- `--secondary`: Secondary brand color (#1E9091)
- `--content-padding-top`: Dynamic padding for fixed header

### Animations

- **Scroll-triggered transitions**: 300ms opacity and transform
- **Glowing dot**: Ping animation for special indicators
- **Underline effects**: Smooth width transitions on hover
- **Logo animation**: Scroll-up effect on hover

## Customization

### Adding Auth Buttons

To add login/signup buttons to the header, pass the `auth` prop:

```typescript
<Header
    menu={navigationLinks}
    logo={<Logo />}
    logo2={<Logo2 />}
    logo3={<Logo3 />}
    auth={{
        login: { title: "Login", url: "/login" },
        signup: { title: "Sign Up", url: "/signup" }
    }}
/>
```

### Adding Dropdown Menus

To create dropdown menus, add nested items in navigation config:

```typescript
{
    title: "Services",
    url: "/services",
    items: [
        {
            title: "Therapy",
            url: "/services/therapy",
            description: "Individual and group therapy",
            icon: <TherapyIcon />
        },
        // More items...
    ]
}
```

### Glowing Dot Indicator

The glowing dot automatically appears on links titled "Kontakt" or "Terminvereinbarung". To customize:

Edit `components/header/index.tsx`, line ~295:
```typescript
glowing={item.title == "Kontakt" || item.title === "Terminvereinbarung"}
```

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Radix UI primitives
- **Type Safety**: TypeScript 5
- **Package Manager**: bun (workspace)

## Next Steps

1. **Add your logo files** to `public/logo/`
2. **Customize navigation** in `config/nav.ts`
3. **Add team members** in `config/team-members.ts`
4. **Create additional pages** in the `app/` directory
5. **Customize colors** in `app/styles/globals.css`

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/)
