import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { blogsData } from './data';
import singleMirrorLadyImg from '@/public/images/photos/single-mirror-lady.png';
import MenuCTA from '@/components/header/menuCta';
import { formatDate } from '@/utils/lib';

export const metadata: Metadata = {
  title: 'Institut - Aktuelles von Systemica',
  description: 'Alle Neuigkeiten von Systemica auf einen Blick',
};

const Aktuelles = () => {
  return (
    <div className='bg-[#fff]'>
      <MenuCTA />

      <section className='max-w-6xl mx-auto px-4 pt-4 pb-20 md:pt-14 md:pb-48 grid gap-6 md:grid-cols-2 md:gap-10'>
        <div className='border rounded-xl flex flex-col justify-between'>
          <div className='p-4 md:p-6'>
            <h3 className='font-bold text-[#363f4a] text-2xl md:text-6xl lg:text-7xl'>
              Aktuelles von Systemica
            </h3>

            <p className='mt-3 md:mt-5 lg:mt-7 md:text-lg lg:text-xl'>
              Alle Neuigkeiten in Systemica, um Systemica und um
              Systemica herum.
            </p>
          </div>

          {/* <div className='bg-red-500 mt-auto'> */}
          <Image
            src={singleMirrorLadyImg}
            alt={`design lady image`}
            className='rounded-t-xl mx-auto'
          />
          {/* </div> */}
        </div>

        {blogsData.map((card, index) => (
          <Link
            href={card.link}
            key={index}
            className='border rounded-xl'
          >
            <div className='rounded-t-xl md:h-[28rem]'>
              <Image
                src={card.image}
                alt={`${card.title} image`}
                className='rounded-t-xl h-full w-full object-cover'
              />
            </div>

            <div className='p-4'>
              <h3 className='font-semibold text-[#363f4a] text-lg md:text-xl lg:text-2xl'>
                {card.title}
              </h3>

              <p className='mt-3 md:mt-5 lg:mt-6 md:text-lg text-[#6f7680]'>
                {formatDate(card.date)}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
};

export default Aktuelles;
