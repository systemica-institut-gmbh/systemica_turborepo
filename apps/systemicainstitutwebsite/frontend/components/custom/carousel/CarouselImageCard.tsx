import Image from 'next/image';

import { CarouselImageCardType } from '@/interfaces';
import Link from 'next/link';

const CarouselImageCard = ({
  card,
}: {
  card: CarouselImageCardType;
}) => {
  return (
    <Link
      href={card.href}
      className='grid gap-2 place-items-center text-[#6f7680] pt-2 md:flex md:flex-col md:justify-end md:gap-3 mx-auto h-full'
    >
      <div className='grid place-items-center w-52'>
        <Image src={card.image} alt={card.type} />
      </div>
      <p className='text-center text-sm w-52 md:w-fit pb-2'>
        {card.text}
      </p>
    </Link>
  );
};

export default CarouselImageCard;
