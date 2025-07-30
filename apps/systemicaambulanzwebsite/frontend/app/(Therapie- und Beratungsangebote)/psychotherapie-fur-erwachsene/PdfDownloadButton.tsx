import Image from 'next/image';

import pdfIcon from '@/public/images/icons/broken-photo.png';
import downloadIcon from '@/public/images/icons/download-blue.svg';

const PdfDownloadButton = () => {
  return (
    <a
      href='/docs/Psychotherapie-fur-Erwachsene.pdf'
      target='_blank'
      rel='noreferrer noopener'
      className='border border-[#d6d8dc] rounded-xl flex gap-2 justify-between items-center p-4 cursor-pointer text-lg'
    >
      <span className='flex-1 flex gap-3 justify-start items-center'>
        <Image src={pdfIcon} alt='pdf icon' height={40} />
        <span className='text-[#363f4a] font-semibold opacity-90 leading-6 text-sm md:text-lg'>
          Psychotherapie für Erwachsene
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
