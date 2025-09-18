import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';

import sabineHaaseImg from '@/public/images/people/sabine-haase.png';

const defaultContent = (
  <>
    Ihren Termin können Sie auch{' '}
    <Link href={'/patientinnenportal'}>online vereinbaren.</Link>
  </>
);

const SectionFooter = ({
  content = defaultContent,
  image = sabineHaaseImg,
  imageAltText = 'Sabine Haase',
}: {
  content?: React.JSX.Element;
  image?: StaticImageData;
  imageAltText?: string;
}) => {
  return (
    <div className='bg-[#e2f2f2] w-screen left-0 static -mt-10'>
      <div className='w-full max-w-6xl mx-auto p-4 text-[#363f4a] font-[500] [&_a]:font-semibold md:text-lg lg:text-xl md:py-5 md:px-3 relative'>
        <span className='[&_a]:text-[#1e9091]'>{content}</span>
        <span className='hidden md:block absolute bottom-0 right-0 h-[16rem]'>
          <Image
            src={image}
            alt={imageAltText}
            className='h-full w-auto'
          />
        </span>
      </div>
    </div>
  );
};

export default SectionFooter;
