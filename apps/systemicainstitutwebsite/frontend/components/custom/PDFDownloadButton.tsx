import Image, { StaticImageData } from 'next/image';

import pdfIcon from '@/public/images/icons/broken-photo.png';
import downloadIcon from '@/public/images/icons/download-blue.svg';
import { PDFDownloadButtonType } from '@/interfaces';

const PdfDownloadButton = ({
  icon = pdfIcon,
  pdfLocation,
  text,
}: PDFDownloadButtonType) => {
  return (
    <a
      href={pdfLocation}
      target='_blank'
      rel='noreferrer noopener'
      className='border border-[#d6d8dc] rounded-xl flex gap-2 justify-between items-center p-4 cursor-pointer text-lg mb-8'
    >
      <span className='flex-1 flex gap-3 justify-start items-center'>
        <Image src={icon} alt='pdf icon' height={40} />
        <span className='text-[#54595f] font-semibold leading-6 text-lg'>
          {text}
        </span>
      </span>

      <span className='flex gap-3 justify-start items-center'>
        <Image src={downloadIcon} alt='download icon' />
        <span className='text-[#005859] font-[500] leading-6 text-sm md:text-lg'>
          Download
        </span>
      </span>
    </a>
  );
};

export default PdfDownloadButton;
