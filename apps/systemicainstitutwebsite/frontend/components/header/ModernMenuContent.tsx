import { Dispatch, Fragment, SetStateAction } from 'react';

const ModernMenuContent = ({
  activeMenu,
  setActiveMenu,
}: {
  activeMenu: JSX.Element[];
  setActiveMenu: Dispatch<SetStateAction<JSX.Element[] | null>>;
}) => {
  return (
    <section className='hidden md:block modern-menu fixed w-screen h-screen bg-black/30 backdrop-blur-sm text-[#363f4a] z-20 mt-[47px]'>
      <div
        className='w-full h-fit bg-white'
        onMouseLeave={() => setActiveMenu(null)}
        onClick={() => setActiveMenu(null)}
      >
        <div className='w-full max-w-6xl mx-auto grid items-start justify-between grid-cols-3 gap-x-4 gap-y-6 text-sm px-4 py-12 [&_h6]:mb-1 leading-6'>
          {activeMenu.map((item, index) => (
            <Fragment key={index}>{item}</Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModernMenuContent;
