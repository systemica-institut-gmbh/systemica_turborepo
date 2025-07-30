import Link from 'next/link';
import Image from 'next/image';

import { MainBlueSectionType } from '@/interfaces';
import Button from './Button';
import Heading from './Heading';

const MainBlueSection = ({
  section,
  customClass = '',
}: {
  section: MainBlueSectionType;
  customClass?: string;
}) => {
  return (
    <section className={`py-10 pb-0 px-4 mb-10 md:mb-0 md:-mt-14 bg-[#e2f2f2] ${customClass}`}>
      <div className='grid gap-8 lg:gap-16 lg:grid-cols-2 lg:max-w-6xl mx-auto'>
        <div className='max-w-4xl mx-auto'>
          
          <Heading
            text={section.title}
            size='text-2xl lg:text-3xl mb-4'
            mdSize='lg:text-3xl md:pt-10 lg:leading-[2.6rem]'
          />

          <Link
            href={section.link.href}
            className='font-[500] flex gap-3 text-center mx-auto mb-2 lg:text-lg'
          >
            <span>{section.link.text}</span>
          </Link>

          <p className={`leading-[1.6] mb-4 md:mb-6 lg:text-lg`}>
            {section.text}
          </p>

          <div className='flex items-center justify-start flex-wrap gap-4 sm:gap-6'>
            {section.buttons.map((button, index) => (
              <Button
                key={index}
                text={button.text}
                href={button.href}
                bgColor={button.bgColor}
                textColor={button.color}
              />
            ))}
          </div>
        </div>

        <div
          className={`grid items-center justify-center lg:mb-auto mt-6 lg:mt-16
        `}
        >
          <Image src={section.img} alt={`${section.title} image`} />
        </div>
      </div>
    </section>
  );
};

export default MainBlueSection;
