import { ArrowRight, Check } from "lucide-react";
import { Button } from "@repo/ui-shadcn/button";
import { cn } from "@repo/utils";
interface BannerProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonUrl?: string;
  items?: string[];
}

const Banner = ({
  title,
  description,
  buttonText,
  buttonUrl,
  items,
}: BannerProps) => {
  return (
    <section
      className={cn(
        "flex flex-col items-start justify-between gap-8 rounded-lg bg-muted px-6 py-10 md:flex-row lg:px-20 lg:py-16",
        !items && "items-center px-0"
      )}
    >
      <div
        className={cn(
          "flex flex-col items-start md:w-1/2",
          !items && "items-center text-center md:w-full px-32"
        )}
      >
        <h4 className="mb-1 text-2xl font-sans font-bold md:text-3xl">
          {title}
        </h4>
        <p className="text-muted-foreground">{description}</p>
        <Button className="mt-6 bg-primary" asChild>
          <a href={buttonUrl} target="_blank">
            {buttonText} <ArrowRight className="size-4" />
          </a>
        </Button>
      </div>
      {items && (
        <div className={cn(items && "md:w-1/3")}>
          <ul className="flex flex-col space-y-2 text-sm font-medium">
            {items.map((item, idx) => (
              <li className="flex items-center" key={idx}>
                <Check className="mr-4 size-4 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
};
export { Banner };
