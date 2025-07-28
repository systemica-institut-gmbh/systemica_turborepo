import Image from 'next/image';

import NavLink from '@/components/custom/NavLink';
import Heading from '@/components/custom/Heading';
import { HomeSectionType } from '@/interfaces';

const OpenDoorSection = ({ doorSection }: { doorSection: HomeSectionType}) => {
  return (
    <section className='px-4 md:px-0 py-10 max-w-6xl mx-auto md:grid md:grid-cols-2 md:gap-10 md:justify-between md:items-center md:z-10'>
      <div className='w-1/2 md:w-full mx-auto mb-6 md:mb-2'>
        <Image src={doorSection.image!} alt='Open door image' />
      </div>

      <div>
        <Heading
          text={doorSection.title}
          size='text-2xl'
          mdSize='md:text-4xl'
        />
        <p>{doorSection.text}</p>

        <ul className='hidden md:block md:mt-5'>
          {doorSection.links?.map((link, index) => (
            <NavLink
              href={link.href}
              text={link.text}
              key={index}
              color='text-[#005859]'
              inline
              target={link.target ?? '_self'}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default OpenDoorSection