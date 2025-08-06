import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';

export const metadata: Metadata = {
  title: 'Patient:innenportal | Systemica Ambulanz',
  description:
    'Unsere Ambulanz für systemische Psychotherapie bietet Einzel- und Gruppenbehandlungen. Anerkannt durch alle gesetzlichen und privaten Krankenkassen.',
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
    <div className='bg-[#fff] grid gap-2'>
      <section className='max-w-6xl mx-auto'>
        <div className='mx-auto'>
          <SystemicaLogoVideo />
        </div>

        <div className='text-center grid gap-6 max-w-[22rem] mx-auto text-lg mb-20 md:-mt-20'>
          <Heading
            text={'In Umsetzung'}
            size='text-[2.6rem]'
            mdSize='md:pt-10'
          />
          <p>
            Diese Funktion wird derzeit überarbeitet und wird in Kürze
            zur Vefügung stehen.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Patientinnenportal;
