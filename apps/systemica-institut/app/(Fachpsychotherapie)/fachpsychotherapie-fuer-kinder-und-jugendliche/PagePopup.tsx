'use client';

import React from 'react';

import { metroFont } from '@/utils/fonts';

const PagePopup = () => {
  const [isVisible, setIsVisible] = React.useState(true);

  return (
    <section
      className={`w-screen h-screen fixed top-0 z-30 bg-black/60 backdrop-blur-sm items-start justify-center transition-opacity duration-1000 ${
        isVisible ? 'opacity-100 grid' : 'opacity-0 hidden'
      }`}
    >
      <div className='bg-white w-11/12 max-w-3xl rounded-xl overflow-hidden mx-auto mt-20'>
        <div
          className={`max-h-[36rem] transition-all duration-700 h-[60dvh] md:h-fit my-4 md:my-6 px-4 md:px-6 flex flex-col gap-6 overflow-y-scroll md:overflow-y-auto pb-5 md:pb-0`}
        >
          <p className='text-sm'>
            Bitte beachten Sie, dass die Weiterbildungsbefugnis für die fachpsychotherapeutische Weiterbildung im Gebiet Kinder und Jugendliche ggw. noch nicht bei der Landespsychotherapeutenkammer Baden-Württemberg beantragt wurde und noch in Vorbereitung ist.
          </p>

          {/* options buttons */}
          <div className='flex flex-col gap-3 md:flex-row md:gap-4'>
            <button
              className='bg-[#eff8f8] hover:bg-[#005859] text-[#005859] hover:text-white transition-colors duration-300 py-1 md:py-[0.4rem] md:px-4 rounded-full text-sm font-[500]'
              onClick={() => setIsVisible(false)}
            >
              Bestätigen
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PagePopup;
