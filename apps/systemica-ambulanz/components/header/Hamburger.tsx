'use client';

import Link from 'next/link';
import { useState } from 'react';

import { menuLinks } from './menuLinks';
import PingAnimation from '../custom/PingAnimation';

const HamburgerMenu = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  return (
    <div className='md:hidden'>
      <div
        className='grid items-center justify-between h-6 cursor-pointer transition-all'
        onClick={() => setMenuIsOpen((prevState) => !prevState)}
      >
        <div
          className={`h-[2px] w-6 bg-white rounded-sm origin-top-left transition-all duration-300 ${
            menuIsOpen && 'rotate-45'
          }`}
        ></div>
        <div
          className={`h-[2px] w-6 bg-white rounded-sm transition-all duration-300 
          ${menuIsOpen && 'opacity-0'}`}
        ></div>
        <div
          className={`h-[2px] w-6 bg-white rounded-sm origin-bottom-left transition-all duration-300 
          ${menuIsOpen && '-rotate-45'}`}
        ></div>
      </div>

      <div
        className={`absolute top-14 left-0 w-screen bg-white overflow-hidden transition-all duration-200 origin-top
         ${menuIsOpen ? 'h-[calc(100vh-3.5rem)]' : 'h-0'}
         `}
      >
        <ul className='h-full flex flex-col pt-10'>
          {menuLinks.map((link) => (
            <li
              key={link.label}
              className='font-bold py-2 mb-2 flex items-center px-4'
              onClick={() => setMenuIsOpen(false)}
            >
              <Link
                href={link.href}
                className='text-[#363f4a] text-xl w-full h-full grid items-center'
              >
                <span className='relative w-fit h-fit menu-link'>
                  {link.label}
                  {link.label === 'Portal' && <PingAnimation />}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HamburgerMenu;
