import { TherapistType } from '@/interfaces';
import Image from 'next/image';

const TherapistCard = ({
  therapist,
}: {
  therapist: TherapistType;
}) => {
  return (
    <div className='border border-[#d6d8dc] bg-[#f8f9fa] rounded-2xl flex flex-col items-center justify-between gap-10 text-center'>
      <div className='w-full rounded-t-2xl'>
        <Image
          src={therapist.image}
          alt={therapist.name}
          className='rounded-t-2xl lg:w-full'
          width={340}
        />
      </div>

      <div className='flex flex-col gap-1 px-6 pb-6'>
        <h3 className='text-lg font-bold text-[#005859]'>
          {therapist.name}
        </h3>
        <p>{therapist.title}</p>
        <span className='text-[#1e9091]'>{therapist.location}</span>
      </div>
    </div>
  );
};

export default TherapistCard;
