import {
  formInputGroups,
  pageInfo,
  questionnaireQuestions,
  questionnaireRatingScales,
} from './data';
import ContactForm from '@/components/custom/ContactForm';
import Heading from '@/components/custom/Heading';
import { SectionInfo } from '@/components/custom/dataComponentMapper';

const FormSection = () => {
  return (
    <section className='mt-5 w-full max-w-6xl mx-auto md:grid md:grid-cols-5 gap-x-10 lg:gap-x-16'>
      <Heading
        text={'Umfrage zum Therapieerfolg'}
        size='text-[1.4rem]'
        mdSize='text-3xl lg:text-3xl px-4 md:col-span-3 mb-0 z-10'
      />

      <div className='md:col-span-3 md:-mt-10'>
        <div className='md:hidden m-4'>
          <SectionInfo info={pageInfo} />
        </div>

        <ContactForm
          btnText='Absenden'
          inputs={formInputGroups}
          bgColor='bg-[#fff]'
          questionnaire={{
            questions: questionnaireQuestions,
            ratingScales: questionnaireRatingScales,
          }}
        />
      </div>

      <div className='md:col-span-2 p-4 md:-mt-20'>
        <div className='hidden md:block'>
          <SectionInfo info={pageInfo} />
        </div>
      </div>
    </section>
  );
};

export default FormSection;
