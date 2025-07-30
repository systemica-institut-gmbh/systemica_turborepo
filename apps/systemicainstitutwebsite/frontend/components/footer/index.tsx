import FooterLinks from './FooterLinks';
import FooterAccordion from './FooterAccordion';
import Carousel from '../custom/carousel';
import { carouselCards } from './carouselData';

const Footer = () => {
  return (
    <footer className='md:px-2 lg:px-0 bg-[#f4f5f5] grid gap-4'>
      <Carousel cards={carouselCards} limitDots bg='bg-[#ededed] pb-6' />
      <FooterAccordion />
      <FooterLinks />
    </footer>
  );
};

export default Footer;
