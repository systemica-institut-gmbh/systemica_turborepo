'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion, Variants } from 'framer-motion';

import { mobileMenuLinks } from '../menuLinks';
import PingAnimation from '../../custom/PingAnimation';
import Hamburger from './Hamburger';

const MobileMenu = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState<number | null>(
    null
  );

  const primaryVariants: Variants = {
    hidden: {
      x: '-20px',
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        ease: 'easeInOut',
        duration: 0.4,
      },
    },
    exit: {
      x: '-20px',
      opacity: 0,
    },
  };

  const secVariants: Variants = {
    hidden: {
      x: '20px',
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        ease: 'easeInOut',
        duration: 0.4,
      },
    },
    exit: {
      x: '20px',
      opacity: 0,
    },
  };

  const secondaryMenu = mobileMenuLinks[
    activeTabIndex!
  ]?.subLinks?.map((subLink) => (
    <li
      key={subLink.text}
      className='capitalize font-semibold py-1 flex items-center px-4'
      onClick={() => setMenuIsOpen(false)}
    >
      <Link
        href={subLink.url}
        className='text-[#363f4a] text-xl font-bold w-full h-full grid items-center'
      >
        <span className='relative w-fit h-fit menu-link'>
          {subLink.text}
          {subLink.text === 'Portal' && <PingAnimation />}
        </span>
      </Link>
    </li>
  ));

  return (
    <div className='lg:hidden'>
      <Hamburger
        setMenuIsOpen={setMenuIsOpen}
        menuIsOpen={menuIsOpen}
        activeTabIndex={activeTabIndex}
        setActiveTabIndex={setActiveTabIndex}
      />

      <div
        className={`absolute top-14 left-0 w-screen bg-white overflow-hidden transition-all duration-200 origin-top
            ${menuIsOpen ? 'h-[calc(100vh-3.5rem)]' : 'h-0'}
            `}
      >
        <AnimatePresence mode='popLayout'>
          {activeTabIndex === null && (
            <motion.ul
              className='h-full flex flex-col gap-4 pt-10'
              variants={primaryVariants}
              initial='hidden'
              animate='visible'
              exit='exit'
            >
              {mobileMenuLinks.map((link, index) => (
                <li
                  key={link.label}
                  className='capitalize font-semibold flex items-center px-4'
                  onClick={() => {
                    link.subLinks
                      ? setActiveTabIndex(index)
                      : setMenuIsOpen(false);
                  }}
                >
                  <Link
                    href={link.href}
                    target={
                      link.href?.startsWith('http')
                        ? '_blank'
                        : '_self'
                    }
                    className='text-[#363f4a] text-2xl font-bold w-full h-full grid items-center'
                  >
                    <span className='relative w-fit h-fit menu-link'>
                      {link.label}
                      {link.label === 'Portal' && <PingAnimation />}
                    </span>
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <AnimatePresence mode='popLayout'>
          {activeTabIndex !== null && (
            <motion.ul
              className='h-full flex flex-col gap-4 pt-10'
              variants={secVariants}
              initial='hidden'
              animate='visible'
              exit='exit'
            >
              {secondaryMenu}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MobileMenu;
