import React, { Dispatch, SetStateAction } from 'react';

interface HamburgerProps {
  setMenuIsOpen: Dispatch<SetStateAction<boolean>>;
  menuIsOpen: boolean;
  activeTabIndex: number | null;
  setActiveTabIndex: Dispatch<SetStateAction<number | null>>;
}

const Hamburger: React.FC<HamburgerProps> = ({
  setMenuIsOpen,
  menuIsOpen,
  activeTabIndex,
  setActiveTabIndex,
}) => {
  return (
    <div
      className='grid items-center justify-between h-6 cursor-pointer transition-all'
      onClick={() =>
        activeTabIndex !== null
          ? setActiveTabIndex(null)
          : setMenuIsOpen(!menuIsOpen)
      }
    >
      <div
        className={`h-[2px] w-6 bg-white rounded-sm origin-top-left transition-all duration-300 ${
          menuIsOpen &&
          (activeTabIndex !== undefined && activeTabIndex !== null
            ? '-rotate-[40deg] translate-y-[0.55rem] w-[1rem]'
            : 'rotate-45')
        }`}
      ></div>
      <div
        className={`h-[2px] w-6 bg-white rounded-sm transition-all duration-300 
          ${menuIsOpen && 'opacity-0'}`}
      ></div>
      <div
        className={`h-[2px] w-6 bg-white rounded-sm origin-bottom-left transition-all duration-300 
          ${
            menuIsOpen &&
            (activeTabIndex !== undefined && activeTabIndex !== null
              ? 'rotate-[40deg] -translate-y-[0.55rem] w-[1rem]'
              : '-rotate-45')
          }`}
      ></div>
    </div>
  );
};

export default Hamburger;
