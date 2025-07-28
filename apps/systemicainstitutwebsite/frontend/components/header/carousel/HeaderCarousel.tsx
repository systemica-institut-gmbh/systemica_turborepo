import CustomCarousel from '@/components/custom/carousel';
import { carouselCards } from './carouselData';
import CarouselImageCard from '@/components/custom/carousel/CarouselImageCard';
import { CarouselImageCardType } from '@/interfaces';

const HeaderCarousel = ({
  cards = carouselCards,
}: {
  cards?: CarouselImageCardType[];
}) => {
  const maxWidth = cards.length < 4 ? 'max-w-6xl' : 'max-w-[90rem]';
  return (
    <>
      <div className='md:hidden'>
        <CustomCarousel cards={cards} arrows />
      </div>

      <div className='hidden md:block py-4'>
        <div className={`w-screen ${maxWidth} lg:mx-auto flex justify-end items-center md:items-end h-full`}>
          {cards.map((card, index) => (
            <CarouselImageCard key={index} card={card} />
          ))}
        </div>
      </div>
    </>
  );
};

export default HeaderCarousel;
