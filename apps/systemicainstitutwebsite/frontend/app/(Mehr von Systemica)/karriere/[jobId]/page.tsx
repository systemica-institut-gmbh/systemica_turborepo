import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { jobs, sectionCardData } from './data';
import locationIcon from '@/public/images/icons/location.svg';
import timeIcon from '@/public/images/icons/time.svg';
import suitcaseIcon from '@/public/images/icons/suitcase.svg';
import Button from '@/components/custom/Button';
import Heading from '@/components/custom/Heading';
import leftChevron from '@/public/images/icons/left-chevron.svg';
import CustomFormAndCard from '@/components/custom/CustomFormAndCard';

export const metadata: Metadata = {
  title: 'Institut - Karriere',
  description: 'Karriere bei Systemica',
};

const SingleJob = ({ params }: { params: { jobId: string } }) => {
  const job = jobs.find((job) => job.id === params.jobId);

  if (!job) {
    return <div>Job not found</div>;
  }

  return (
    <div className='bg-[#fff] pt-10 -mt-[3rem]'>
      <div className='my-10 p-4 max-w-6xl mx-auto'>
        <Link href='/karriere' className='flex items-center gap-2'>
          <span>
            <Image
              src={leftChevron}
              alt='left-chevron'
              className='h-3'
            />
          </span>
          <span>Zurück zu den offenen Stellen</span>
        </Link>
      </div>

      <section className='bg-[#f8f9fa] md:rounded-2xl m-4 p-4 flex flex-col gap-4 md:flex-row justify-between max-w-6xl mx-auto my-10'>
        <div>
          <Heading
            text={job.title}
            size='text-2xl'
            mdSize='md:text-4xl md:-mt-10'
          />

          <div className='flex gap-x-6 gap-y-2 flex-wrap items-center [&_span]:flex [&_span]:gap-2 [&_span]:items-center'>
            <span>
              <Image src={locationIcon} alt='location icon' />
              {job.location}
            </span>
            <span>
              <Image src={timeIcon} alt='time icon' />
              {job.date}
            </span>
            <span>
              <Image src={suitcaseIcon} alt='suitcase icon' />
              {job.type}
            </span>
          </div>
        </div>

        <div className='mb-4'>
          <Button
            href='#bewerbung'
            text='Jetzt Bewerben'
            textColor='text-[#fff]'
          />
        </div>
      </section>

      <section className='max-w-6xl mx-auto my-10 md:mb-20 [&_h3]:font-bold [&_h3]:text-[#363f4a] md:[&_p]:text-lg md:[&_h3]:text-2xl'>
        {job.description.map((paragraph, index) => (
          <div key={index} className='p-4 max-w-3xl'>
            <Heading
              text={paragraph.title}
              size='text-xl'
              mdSize='md:text-2xl'
            />

            <div className='mt-4 md:text-lg'>{paragraph.text}</div>
          </div>
        ))}
      </section>

      <div id='bewerbung'></div>
      <CustomFormAndCard
        text='Bitte fügen Sie Ihrer Bewerbung Ihren Lebenslauf sowie
              weitere relevante Anlagen bei. Ein Motivationsschreiben
              ist nicht zwingend erforderlich.'
        card={sectionCardData}
      />
    </div>
  );
};

export default SingleJob;
