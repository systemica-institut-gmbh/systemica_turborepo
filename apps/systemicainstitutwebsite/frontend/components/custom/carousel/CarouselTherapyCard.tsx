import Image from 'next/image';

import { TherapyTypesType } from '@/interfaces';
import Button from '../Button';

const CarouselTherapyCard = ({
  card,
}: {
  card: TherapyTypesType;
}) => {
  return (
    <div className='px-6 pb-5 md:px-2 md:pb-0 mr-8 md:mr-0'>
      <div className='text-center'>
        <Image
          src={card.image}
          alt={'therapy type representation'}
          className='mx-auto h-44 w-auto'
        />

        <h3 className='font-bold text-[#363f4a] text-xl'>
          {card.title}
        </h3>
        <div className='mt-2 mb-4'>{card.subTitle}</div>

        <Button
          href={card.btnHref ?? '/'}
          text={card.title}
          bgColor='bg-[#1e9091] px-4 py-2'
        />
      </div>

      <div className='border-t bg-[#f7fbfb] mt-10'>
        {card.cards.map((item, index) => (
          <div
            key={index}
            className='flex flex-col gap-5 py-5 items-center md:h-36'
          >
            <Image src={item.icon} alt='icon image' />
            <div className='text-[#363f4a] text-center max-w-[15rem] md:max-w-sm px-2'>
              {item.text}
            </div>
          </div>
        ))}
      </div>

      <div className='w-fit mx-auto mt-5'>
        <Button
          href={card.btnHref ?? '/'}
          text={card.title}
          bgColor='bg-[#1e9091] px-4 py-2'
        />
      </div>
    </div>
  );
};

export default CarouselTherapyCard;
