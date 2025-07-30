import FooterLinks from './FooterLinks';
import FooterAccordion from './FooterAccordion';

const Footer = () => {
  return (
    <footer className='pt-6 md:px-2 lg:px-0 bg-[#f4f5f5] grid gap-4'>
      <FooterAccordion />
      <FooterLinks />
    </footer>
  );
};

export default Footer;
