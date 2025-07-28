import Image from 'next/image';
import Link from 'next/link';

import systemicaLogo from '@/public/images/logos/white-logo.png';

const MenuLogo = () => {
  return (
    <div className='flex-1 grid place-content-center md:flex-none max-w-6'>
      <Link href={'/'} className='translate-x-4 md:translate-x-0'>
        <Image src={systemicaLogo} alt='Systemica Ambulanz Logo' />
      </Link>
    </div>
  );
};

export default MenuLogo;
