import DesktopMenu from './DesktopMenu';
import HamburgerMenu from './Hamburger';
import MenuLogo from './MenuLogo';
import Profile from './Profile';

const Header = () => {
  return (
    <div className='relative'>
      <div className='bg-[#005859] text-white fixed top-0 left-0 w-screen z-20'>
        <div className='p-4 md:py-[0.8rem] md:px-[0.85rem] flex h-14 md:h-auto relative justify-between items-center sm:gap-10 max-w-6xl md:m-auto'>
          <HamburgerMenu />
          <MenuLogo />
          <DesktopMenu />
          <Profile />
        </div>
      </div>
    </div>
  );
};

export default Header;
