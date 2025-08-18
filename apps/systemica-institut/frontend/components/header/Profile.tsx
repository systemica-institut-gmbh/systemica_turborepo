import Image from 'next/image';
import Link from 'next/link';

import cartImg from '@/public/images/icons/cart.svg';
import userImg from '@/public/images/icons/user.svg';
import PingAnimation from '../custom/PingAnimation';

const Profile = () => {
  return (
    <div className='flex gap-5 md:gap-10 lg:gap-14 items-center h-full justify-center'>
      <div className='relative'>
        <Link href={'/'}>
          <Image src={cartImg} alt='Address book' />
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
