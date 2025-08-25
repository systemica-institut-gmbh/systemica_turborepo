import Link from 'next/link';

import { menuLinks } from './menuLinks';
import PingAnimation from '../custom/PingAnimation';

const DesktopMenu = () => {
  return (
    <ul className='hidden md:flex text-sm gap-9 flex-wrap justify-center'>
      {menuLinks.map((link) => (
        <li key={link.label}>
          <Link href={link.href} className='text-[#f4f5f5]'>
            <span className='relative w-fit h-fit'>
              {link.label}
              {link.label === 'Portal' && <PingAnimation />}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default DesktopMenu;
