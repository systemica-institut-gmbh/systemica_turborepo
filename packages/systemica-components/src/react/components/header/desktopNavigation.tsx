import { Dispatch, SetStateAction, ReactElement } from 'react';

import PingAnimation from '../pingAnimation/pingAnimation';
import { MdKeyboardArrowDown } from 'react-icons/md';

const DesktopNavigation = ({
  setActiveMenu,
  desktopLinks,
  isInstitut,
}: {
  setActiveMenu: Dispatch<SetStateAction<ReactElement[] | null>>;
  desktopLinks: any[];
  isInstitut: boolean;
}) => {
  return (
    <ul className={`hidden flex-wrap gap-9 text-sm ${!isInstitut ? 'md:flex justify-center' : 'relative max-w-4xl flex-1 justify-between lg:flex'}`}>
      {desktopLinks.map(link => (
        <li key={link.label}>
          <a href={link.href} target={link.target ?? '_self'} className="group flex items-center gap-1 text-[#f4f5f5]" onMouseOver={() => setActiveMenu(link.hoverContent ?? null)}>
            <span className="relative h-fit w-fit font-normal">
              {link.label}
              {link.label === 'Portal' && <PingAnimation />}
            </span>

            {link.hoverContent && <MdKeyboardArrowDown className="arrow text-lg transition duration-300 group-hover:rotate-180" />}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default DesktopNavigation;
