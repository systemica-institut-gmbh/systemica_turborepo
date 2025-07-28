import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Institut - Kalender',
  description: 'Systemica Institut Kalender',
};

const Kalender = () => {
  return (
      <>
          <div className='bg-[#fff] grid gap-2'>
              <section className='px-4 py-4 lg:px-8 lg:py-16'>
                  <systemica-calendar/>
              </section>
          </div>
      </>

  );
};

export default Kalender;
