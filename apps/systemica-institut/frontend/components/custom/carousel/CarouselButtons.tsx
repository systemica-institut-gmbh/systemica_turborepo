import rightChevronImg from '@/public/images/icons/right-chevron.png';
import leftChevronImg from '@/public/images/icons/left-chevron.png';
import Image from 'next/image';

const CarouselButtons = ({
  next,
  previous,
  goToSlide,
  ...rest
}: any) => {
  return (
    <div className='carousel-button-group absolute flex justify-between items-center w-full px-4'>
      <span className='w-6 h-6'>
        <Image
          src={leftChevronImg}
          alt='Left chevron'
          onClick={() => previous()}
          className='h-full w-full cursor-pointer'
        />
      </span>
      <span className='w-6 h-6'>
        <Image
          src={rightChevronImg}
          alt='Right chevron'
          onClick={() => next()}
          className='h-full w-full cursor-pointer'
        />
      </span>
    </div>
  );
};

export default CarouselButtons;
