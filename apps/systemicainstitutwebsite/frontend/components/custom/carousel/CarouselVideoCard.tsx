import VideoCard from '@/app/(Systemica)/systemisch-erleben/VideoCard';
import { VideoCardType } from '@/interfaces';

const CarouselVideoCard = ({ card }: { card: VideoCardType }) => {
  return (
    <div className='mr-8 md:mr-0'>
      <VideoCard video={card} />
    </div>
  );
};

export default CarouselVideoCard;
