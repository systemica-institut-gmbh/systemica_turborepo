import { Metadata } from 'next';

import MainSection from '@/components/custom/MainSection';
import { heroSection } from './data';
import SectionFooter from '@/components/custom/SectionFooter';
import FormSection from './FormSection';

export const metadata: Metadata = {
  title: 'Ihr Behandlungserfolg Ist Uns Wichtig | Systemica Ambulanz',
  description:
    'Behandlungserfolg | Auf dieser Seite können Sie, die bei uns durchgeführte Behandlung anonym evaluieren und uns ein Feedback hinterlassen.',
};

const IhrBehandlungserfolgIstUnsWichtig = () => {
  return (
    <div className='bg-[#fff] grid gap-2'>
      <MainSection
        section={heroSection}
        wide={1}
        index={0}
        customClass='mb-14 md:mb-6'
      />

      <FormSection />

      <div className='mt-4 md:mt-10'>
        <SectionFooter />
      </div>
    </div>
  );
};

export default IhrBehandlungserfolgIstUnsWichtig;
