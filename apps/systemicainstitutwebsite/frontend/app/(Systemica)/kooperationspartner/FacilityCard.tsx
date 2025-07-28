import Image from 'next/image';

import { FacilityType } from '@/interfaces';
import organizationIcon from '@/public/images/icons/organization.png';
import NavLink from '@/components/custom/NavLink';
import externalLinkDarkIcon from '@/public/images/icons/external-link-dark.svg';

const FacilityCard = ({ facility }: { facility: FacilityType }) => {
  return (
    <div className='bg-[#F8F9fA] rounded-lg max-w-md md:px-5 p-5 flex flex-col gap-5'>
      <span className='grid place-items-center w-[40%] mb-4'>
        <Image
          src={organizationIcon}
          alt='organization icon'
          className='w-full'
        />
      </span>

      <div className='flex flex-col gap-1'>
        <h5 className='font-bold text-[#363f4a]'>{facility.name}</h5>
        <p className='mt-2'>{facility.leader}</p>
      </div>

      <div className='mt-auto'>
        <NavLink
          href={facility.website}
          text='Mehr erfahren'
          icon={externalLinkDarkIcon}
          color='text-[#005859]'
        />
      </div>
    </div>
  );
};

export default FacilityCard;
