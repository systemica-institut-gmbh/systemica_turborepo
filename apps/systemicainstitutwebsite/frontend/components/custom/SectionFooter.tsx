import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';

import prettyRedHeadLadyImg from '@/public/images/people/pretty-redhead.png';

const defaultContent = (
  <>
    Sie sind an einem Praktikum bei uns interessiert? Wir freuen uns
    auf Ihre <Link href={'/kontakt'}>Anfrage.</Link>
  </>
);

const SectionFooter = ({
  content = defaultContent,
  image = prettyRedHeadLadyImg,
  imageAltText = 'pretty redhead',
  imageClasses = '',
}: {
  content?: React.JSX.Element;
  image?: StaticImageData;
  imageAltText?: string;
  imageClasses?: string;
}) => {
  return (
    <div className='bg-[#e2f2f2] w-screen left-0 static'>
      <div className='w-full max-w-6xl mx-auto p-4 text-[#363f4a] [&_a]:font-bold font-[500] md:text-lg lg:text-xl md:py-5 md:px-3 relative'>
        <span className='[&_a]:text-[#1e9091]'>{content}</span>
        <span className={`hidden md:block absolute bottom-0 right-0 ${imageClasses}`}>
          <Image
            src={image}
            alt={imageAltText}
          />
        </span>
      </div>
    </div>
  );
};

export default SectionFooter;
