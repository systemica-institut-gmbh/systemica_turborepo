import { Metadata } from 'next';

import Heading from '@/components/custom/Heading';
import { siteLinks, blogs } from './data';
import LinkGroup from './LinkGroup';

export const metadata: Metadata = {
  title: 'Institut - Seitenübersicht',
  description: 'Systemica Seitenübersicht',
};

const Seitenuebersicht = () => {
  return (
    <div className='p-4 py-10 max-w-6xl mx-auto md:grid md:gap-10 md:pb-28'>
      <Heading
        text='Systemica Seitenübersicht'
        size='text-xl'
        mdSize='md:text-2xl md:leading-5 md:mb-0'
      />

      <section className='grid gap-8 md:grid-cols-3 md:gap-5 mb-8 md:mb-0'>
        <div className='flex flex-col gap-8 md:gap-10'>
          {siteLinks.slice(0, 2).map((group, index) => (
            <LinkGroup key={index} group={group} />
          ))}
        </div>

        <div className='flex flex-col gap-8 md:gap-10'>
          {siteLinks.slice(2, 4).map((group, index) => (
            <LinkGroup key={index} group={group} />
          ))}
        </div>

        <div className='flex flex-col gap-8 md:gap-10'>
          {siteLinks.slice(4).map((group, index) => (
            <LinkGroup key={index} group={group} />
          ))}
        </div>
      </section>

      <hr className='hidden md:block md:h-1' />

      <section>
        <div className='grid gap-8 md:grid-cols-3 md:gap-5'>
          {blogs.map((group, index) => (
            <LinkGroup key={index} group={group} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Seitenuebersicht;
