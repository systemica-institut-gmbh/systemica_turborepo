import { Dispatch, SetStateAction } from 'react';
import Link from 'next/link';

import { desktopLinks } from './menuLinks';
import PingAnimation from '../custom/PingAnimation';
import { MdKeyboardArrowDown } from 'react-icons/md';

const DesktopMenu = ({
  setActiveMenu,
}: {
  setActiveMenu: Dispatch<SetStateAction<JSX.Element[] | null>>;
}) => {
  return (
    <ul className='hidden lg:flex text-sm gap-9 flex-wrap justify-between flex-1 max-w-4xl relative'>
      {desktopLinks.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            target={link.target ?? '_self'}
            className='text-[#f4f5f5] flex items-center gap-1 group'
            onMouseOver={() =>
              setActiveMenu(link.hoverContent ?? null)
            }
          >
            <span className='relative w-fit h-fit font-normal'>
              {link.label}
              {link.label === 'Portal' && <PingAnimation />}
            </span>

            {link.hoverContent && (
              <MdKeyboardArrowDown className='text-lg arrow group-hover:rotate-180 transition duration-300' />
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default DesktopMenu;
