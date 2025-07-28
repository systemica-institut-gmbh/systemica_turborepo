import Image from 'next/image';

import NavLink from '@/components/custom/NavLink';
import { HomeSectionType } from '@/interfaces';
import Button from './Button';
import Heading from './Heading';
import MenuCTA from '../header/menuCta';

const MainSection = ({
  section,
  wide,
  index,
  hasCta = true,
  ctaType,
  ctaTransition,
  customClasses = '',
}: {
  section: HomeSectionType;
  wide?: number;
  index?: number;
  hasCta?: boolean;
  ctaType?: number;
  ctaTransition?: boolean;
  customClasses?: string;
}) => {
  return (
    <section
      className={`text-center ${section.bgColor} ${customClasses}`}
    >
      {hasCta && index === 0 && (
        <MenuCTA content={ctaType} transform={ctaTransition} />
      )}
      <div className='h-full flex flex-col justify-between main-section'>
        <div
          className={`mx-auto px-4 ${
            wide === 1
              ? 'max-w-xl'
              : wide === 2
              ? 'max-w-5xl'
              : wide === 3
              ? 'max-w-6xl'
              : 'max-w-3xl'
          }`}
        >
          <Heading
            text={section.title}
            tag={hasCta && index === 0 ? 'h1' : 'h2'}
          />
          <p
            className={`leading-[1.5] mb-4 md:mb-6 md:mt-6 text-[1rem] md:text-lg mx-auto w-full ${
              wide === 1
                ? 'md:max-w-2xl lg:max-w-3xl'
                : wide === 2
                ? 'md:max-w-4xl lg:max-w-5xl lg:px-20'
                : wide === 3
                ? 'md:max-w-4xl lg:max-w-5xl lg:px-20'
                : 'lg:max-w-lg'
            }`}
          >
            {section.text}
          </p>

          {section.primaryButtonText && section.buttonHref && (
            <Button
              text={section.primaryButtonText}
              href={section.buttonHref}
            />
          )}

          <div className='flex flex-col md:flex-row gap-x-8 gap-y-3 px-[4vw] sm:px-6 md:px-0 flex-wrap items-center md:w-fit md:gap-x-10 md:text-lg mx-auto justify-center'>
            {section.links?.map((link, index) => (
              <NavLink
                href={link.href}
                text={link.text}
                key={index}
                target={link.target ?? '_self'}
              />
            ))}
          </div>
        </div>

        {section.image && (
          <div
            className={`image-div mt-8 md:mt-4 grid items-center justify-center mx-auto 
            ${wide === 2 ? 'lg:mt-2' : 'lg:mt-2'} max-w-4xl lg:mt-8 ${
              section.imageClasses
            }`}
          >
            <Image
              src={section.image}
              alt={`${section.title} image`}
              className='md:hidden'
            />
            <Image
              src={section.image}
              alt={`${section.title} image`}
              className='hidden md:block'
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default MainSection;
