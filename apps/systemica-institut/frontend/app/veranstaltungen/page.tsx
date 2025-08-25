import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';

export const metadata: Metadata = {
  title: 'Institut - Veranstaltungen',
  description: 'Systemica Institut Veranstaltungen',
};

const SystemicaLogoVideo = () => {
  return (
    <video width='full' autoPlay loop muted preload='none'>
      <source
        src='/videos/systemicaWhiteVideoLogo.mp4'
        type='video/mp4'
      />
      Your browser does not support the video tag.
    </video>
  );
};

const Patientinnenportal = () => {
  return (
    <div className='bg-[#fff] grid gap-2 pt-5'>
      <section className='max-w-5xl mx-auto'>
        <div className='mx-auto'>
          <SystemicaLogoVideo />
        </div>

        <div className='text-center grid gap-2 max-w-[22rem] mx-auto mb-20 md:-mt-20'>
          <Heading
            text={'In Umsetzung'}
            size='text-3xl'
            mdSize='md:pt-10 md:text-5xl'
          />
          <p className='px-4 md:text-lg'>
            Diese Funktion wird derzeit gestaltet und steht bald zur
            Verfügung.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Patientinnenportal;
