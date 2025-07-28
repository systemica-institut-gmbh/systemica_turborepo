import Image from 'next/image';

import Heading from '../Heading';
import { BlueBackgroundSectionCardType } from '@/interfaces';

const CarouselTabCard = ({
  card,
}: {
  card: BlueBackgroundSectionCardType;
}) => {
  return (
    <div
      className={`bg-[#fff] h-full md:h-auto mr-8 md:mr-0 grid justify-between md:flex md:flex-col rounded-2xl ${card.gridClasses}`}
    >
      <div className='p-6'>
        <Heading
          text={card.title}
          size='text-2xl'
          mdSize='md:text-3xl'
        />

        <p className='md:text-lg'>{card.text}</p>
      </div>

      <div
        className={`w-full flex flex-col items-center justify-end rounded-b-2xl`}
      >
        <Image
          src={card.image}
          alt={`${card.title} photo`}
          className='w-auto rounded-b-2xl'
        />
      </div>
    </div>
  );
};

export default CarouselTabCard;
