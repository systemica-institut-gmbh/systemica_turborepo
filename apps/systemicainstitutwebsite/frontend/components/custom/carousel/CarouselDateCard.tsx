import { CarouselDateCardType } from '@/interfaces';
import NavLink from '../NavLink';
import { formatDate } from '@/utils/lib';

const CarouselDateCard = ({
  card,
}: {
  card: CarouselDateCardType;
}) => {
  return (
    <div className='flex flex-col gap-2 w-screen p-4 mr-10'>
      <p className='text-sm'>{formatDate(card.date)}</p>
      <h3 className='text-[#363f4a] font-bold'>{card.title}</h3>
      <p className='text-sm max-w-[22rem]'>{card.description}</p>

      <NavLink
        href={card.link}
        text={'Artikel lesen'}
        color='text-[#005859] text-sm'
        target='_self'
        inline
      />
    </div>
  );
};

export default CarouselDateCard;
