import React from "react";
import { Button } from "@repo/ui-shadcn/button";

function Banner({
  title,
  subtitle,
  description,
  activeButton,
  secondaryButton,
}: {
  title: string;
  subtitle: string;
  description: string;
  activeButton: string;
  secondaryButton: string;
}) {
  return (
    <>
      <div className="bg-[--accent] px-8 lg:px-6 py-4 sm:py-10 lg:py-20">
        <div className="content lg:max-w-[50%]">
          <h3 className="text-xl sm:text-2xl font-semibold">{title}</h3>
          <h4 className="sm:text-lg font-semibold py-3">{subtitle}</h4>
          <p className="text-gray-700 text-sm sm:text-sm md:text-base">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-3">
            <Button className="bg-[--primary] text-white rounded-full">
              {activeButton}
            </Button>
            <Button
              variant="secondary"
              className="bg-[--secondary] rounded-full"
            >
              {secondaryButton}
            </Button>
          </div>
        </div>
        {/* <div className="image hidden md:block">
                <img src="" alt="" />
            </div> */}
      </div>
    </>
  );
}

export { Banner };
