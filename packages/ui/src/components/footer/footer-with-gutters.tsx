"use client";

import { Button } from "@repo/ui-shadcn/button";

interface NavItem {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  items: NavItem[];
}

export interface FooterWithGuttersProps {
  columns: FooterColumn[];
  newsletterTitle?: string;
  copyrightText: string;
  showNewsletter?: boolean;
  showSocialLinks?: boolean;
  LinkComponent: React.ComponentType<any>;
}

export function FooterWithGutters({
  columns,
  newsletterTitle = "BRATSCHI NEWS",
  copyrightText,
  showNewsletter = true,
  showSocialLinks = true,
  LinkComponent,
}: FooterWithGuttersProps) {
  return (
    <footer className="w-full bg-[--primary] text-[--color-background] py-16">
      <div className="container mx-auto px-6 sm:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-white px-2 md:px-2">
          {/* Dynamic Columns */}
          {columns.map((column, index) => (
            <div key={column.title} className="space-y-4">
              <h3 className="text-lg font-sans font-semibold mb-4 lg:h-16">
                {column.title}
              </h3>
              <ul className="space-y-2">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Button
                      variant="link"
                      className="relative text-[--color-background] hover:text-[--color-background] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-background] after:transition-all after:duration-300 hover:after:w-full font-normal"
                      asChild
                    >
                      <LinkComponent href={item.href}>
                        {item.label}
                      </LinkComponent>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Column */}
          {showNewsletter && (
            <div className="space-y-4">
              <h3 className="text-lg font-sans font-semibold mb-4">
                {newsletterTitle}
              </h3>
              <div className="flex flex-col space-y-4">
                <input
                  type="email"
                  placeholder="Ihre E-Mail Adresse"
                  className="bg-transparent border-[--color-background] text-[--color-background] placeholder:text-[--color-background]/70 h-10 px-4 rounded-md"
                />
                <Button
                  variant="outline"
                  className="border-[--color-background] text-[--color-background] hover:bg-[--color-background] hover:text-[--primary]"
                >
                  ANMELDEN
                </Button>
              </div>
            </div>
          )}

          {/* Social Links Column */}
          {showSocialLinks && (
            <div className="flex items-start justify-start lg:justify-end">
              <Button
                variant="ghost"
                className="text-[--color-background] hover:text-[--color-background] p-2"
                asChild
              >
                <LinkComponent href="https://linkedin.com">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                      clipRule="evenodd"
                    />
                  </svg>
                </LinkComponent>
              </Button>
            </div>
          )}
        </div>

        {/* Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-[--color-background]/20 text-white px-4 md:px-2">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm">{copyrightText}</p>
            {/* <Button 
              variant="ghost" 
              className="relative text-[--color-background] hover:text-[--color-background] after:absolute after:-bottom-1 px-0 after:left-0 after:h-[0.5px] after:w-0 after:bg-[--color-background] after:transition-all after:duration-300 hover:after:w-full"
            >
              Cookie-Einstellungen
            </Button> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
