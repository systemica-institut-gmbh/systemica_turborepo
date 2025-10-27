import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';

export const metadata: Metadata = {
  title: 'Patient:innenportal | Systemica Ambulanz',
  description:
    'Unsere Ambulanz für systemische Psychotherapie bietet Einzel- und Gruppenbehandlungen. Anerkannt durch alle gesetzlichen und privaten Krankenkassen.',
};

const Patientinnenportal = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <section className='max-w-6xl w-full py-14 mx-auto'>
        <systemica-patient-onboarding className='w-full' />
      </section>
    </div>
  );
};

export default Patientinnenportal;
