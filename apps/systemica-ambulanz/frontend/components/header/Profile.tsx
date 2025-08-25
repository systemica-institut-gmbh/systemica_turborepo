import Image from 'next/image';

import addressBookImg from '@/public/images/icons/address-book.svg';
import userImg from '@/public/images/icons/user.svg';
import PingAnimation from '../custom/PingAnimation';
import Link from 'next/link';

const Profile = () => {
  return (
    <div className='flex gap-5 items-center h-full justify-center'>
      <div className='relative md:hidden'>
        <Link href={'/patientinnenportal'}>
          <Image src={addressBookImg} alt='Address book' />
          <PingAnimation position='-top-1 -right-1' />
        </Link>
      </div>
      <Link
        href={'https://app.systemica-institut.de'}
        target='_blank'
      >
        <Image src={userImg} alt='User logo' />
      </Link>
    </div>
  );
};

export default Profile;
