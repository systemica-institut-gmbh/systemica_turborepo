import Image from 'next/image';

import { CarouselCustomCardType } from '@/interfaces';
import NavLink from '../NavLink';

const CarouselCustomCard = ({
  card,
  cardsBg,
}: {
  card: CarouselCustomCardType;
  cardsBg?: string;
}) => {
  return (
    <div
      className={`flex flex-col justify-start gap-5 rounded-lg h-full mx-4 py-6 md:py-10 px-4 md:px-10 ${cardsBg}`}
    >
      <div>
        <h3 className='text-2xl md:text-3xl font-bold text-[#363f4a] mb-3 md:mb-6'>
          {card.title}
        </h3>

        <div className={`flex flex-col gap-4 md:gap-8`}>
          {card.content.map((content, index) => (
            <div key={index} className='md:text-lg'>
              {content}
            </div>
          ))}
        </div>
      </div>

      {card.image ? (
        <div className='flex flex-col flex-1 justify-start gap-5 -mb-6 md:-mb-10'>
          <div className='flex gap-x-4 gap-y-2 flex-wrap items-center md:w-full justify-between'>
            {card.links?.map((link, index) => (
              <NavLink
                href={link.href}
                text={link.text}
                key={index}
                color='text-[#005859] md:text-lg'
                target={'_self'}
                inline
              />
            ))}
          </div>

          {card.image && (
            <div className='mt-auto'>
              <Image
                src={card.image}
                alt={`image of ${card.title}`}
              />
            </div>
          )}
        </div>
      ) : (
        <div className='flex gap-x-4 gap-y-2 flex-wrap items-center md:w-fit justify-between'>
          {card.links?.map((link, index) => (
            <NavLink
              href={link.href}
              text={link.text}
              key={index}
              color='text-[#005859] md:text-lg'
              target={'_self'}
              inline
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CarouselCustomCard;
