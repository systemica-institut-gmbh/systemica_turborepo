import Image from 'next/image';

import Heading from './Heading';
import { HomeSectionType } from '@/interfaces';
import Button from './Button';
import NavLink from '@/components/custom/NavLink';
import MenuCTA from '../header/menuCta';

const MainSection = ({
  section,
  wide,
  translateImg,
  index,
  hasCta = true,
  ctaType,
  customClass,
}: {
  section: HomeSectionType;
  wide?: number;
  translateImg?: string;
  index?: number;
  hasCta?: boolean;
  ctaType?: number;
  customClass?: string;
}) => {
  return (
    <section
      className={`text-center ${section.bgColor} ${
        translateImg ? 'h-[140vw] sm:h-[50rem]' : ''
      } ${hasCta && index === 0 && 'mb-10'} ${customClass}`}
    >
      {hasCta && index === 0 && <MenuCTA content={ctaType} />}
      <div
        className={`${
          ((!hasCta && index === 0) || index !== 0) && 'pt-8'
        }`}
      >
        <div
          className={`mx-auto px-4  ${
            wide === 1
              ? 'max-w-3xl'
              : wide === 2
              ? 'max-w-4xl'
              : 'max-w-3xl'
          } main-section`}
        >
          <Heading
            text={section.title}
            tag={hasCta && index === 0 ? 'h1' : 'h2'}
          />
          {section.textTag === 'h3' ? (
            <h3
              className={`leading-[1.6] mb-4 md:mb-6 md:mt-6 text-[1rem] md:text-lg mx-auto w-full font-500 md:max-w-lg`}
            >
              {section.text}
            </h3>
          ) : (
            <p
              className={`leading-[1.6] mb-4 md:mb-6 md:mt-6 text-[1rem] md:text-lg mx-auto w-full ${
                section.textIsBold && 'font-semibold'
              } ${
                wide === 1
                  ? 'md:max-w-2xl lg:max-w-3xl'
                  : wide === 2
                  ? 'md:max-w-4xl lg:max-w-5xl lg:px-20'
                  : 'lg:max-w-lg'
              }`}
            >
              {section.text}
            </p>
          )}

          {section.primaryButtonText && section.buttonHref && (
            <Button
              text={section.primaryButtonText}
              href={section.buttonHref}
            />
          )}

          <div className='flex flex-col md:flex-row gap-x-8 gap-y-3 px-[4vw] sm:px-6 md:px-0 flex-wrap items-center md:w-fit md:gap-x-10 md:text-lg mx-auto justify-center'>
            {section.links.map((link, index) => (
              <NavLink
                href={link.href}
                text={link.text}
                key={index}
                target='_self'
                inline
              />
            ))}
          </div>
        </div>

        {section.image && (
          <div
            className={`image-div mt-8 md:mt-16 ${
              wide === 2 ? 'lg:mt-16' : 'lg:mt-8'
            } grid items-center justify-center lg:mb-auto max-w-5xl mx-auto 
          ${translateImg}
        `}
          >
            <Image
              src={section.image}
              alt={`${section.title} image`}
              className='md:hidden'
              height={!translateImg ? 250 : undefined}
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
