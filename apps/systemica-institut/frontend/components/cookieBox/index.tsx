'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Fragment, useEffect, useState } from 'react';
import axios from 'axios';
import { metroFont } from '@/utils/fonts';

import { deleteCookie, hasCookie, setCookie } from 'cookies-next';

const cookieOptionsButtons = [
  {
    text: 'Cookies akzeptieren',
    id: 'acceptCookies',
  },
  {
    text: 'Cookies ablehnen',
    id: 'rejectCookies',
  },
  {
    text: 'Cookies verwalten',
    id: 'adjustCookies',
  },
];

const footerLinks = [
  {
    text: 'Cookieeinstellungen',
    href: '/cookie',
  },
  {
    text: 'Datenschutzerklärung',
    href: '/datenschutz',
  },
  {
    text: 'Impressum',
    href: '/impressum',
  },
];

export const saveCookies = (optionId: string) => {
  switch (optionId) {
    case 'acceptCookies':
      const cookieSetPromises = [
        axios.post('/api/cookies', {
          name: 'institut-acceptedCookies',
          value: true,
          domain: 'systemica-institut.de',
        }),
        axios.post('/api/cookies', {
          name: 'institut-XSRF-TOKEN',
          value: 'systemica-institut.de',
          domain: 'systemica-institut.de',
        }),
        axios.post('/api/cookies', {
          name: 'institut-Google-Analytics',
          value: 'systemica-institut.de',
          domain: 'systemica-institut.de',
        }),
      ];

      Promise.all(cookieSetPromises)
        .then((responses) => {
          console.log('Cookies set successfully');
        })
        .catch((error) => {
          console.error('Error setting cookies:', error);
        });
      break;
    case 'rejectCookies':
      const cookieDeletePromises = [
        axios.delete('/api/cookies', {
          data: { name: 'institut-acceptedCookies' },
        }),
        axios.delete('/api/cookies', {
          data: { name: 'XSRF-TOKEN' },
        }),
        axios.delete('/api/cookies', {
          data: { name: 'Google Analytics' },
        }),
      ];

      Promise.all(cookieDeletePromises)
        .then((responses) => {
          console.log('Cookies deleted successfully');
        })
        .catch((error) => {
          console.error('Error deleting cookies:', error);
        });
      break;
    default:
      break;
  }
};

const CookieBox = () => {
  const router = useRouter();

  const [isVisible, setIsVisible] = useState(false);
  const [isCanceled, setIsCanceled] = useState(false);

  // cancel the cookie box if the user has already accepted the cookies
  useEffect(() => {
    if (hasCookie('institut-acceptedCookies')) {
      setIsVisible(false);
      setIsCanceled(true);
    }
  }, []);

  // load cookie policy after a second
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const cookieAcceptanceHandler = (optionId: string) => {
    if (optionId === 'adjustCookies') {
      // go to the cookie settings page
      router.push('/cookie');
    } else {
      // set cookie in the browser
      saveCookies(optionId);

      // remove cookie box from the DOM
      setIsVisible(false);

      // slowly remove the cookie box
      setTimeout(() => {
        setIsCanceled(true);
      }, 500);
    }
  };

  return (
    <section
      className={`w-screen h-screen fixed top-0 z-30 bg-black/60 backdrop-blur-sm ${
        isCanceled ? 'hidden' : 'grid'
      } items-start justify-center transition-all duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className='bg-white w-11/12 max-w-3xl rounded-xl overflow-hidden mx-auto mt-20'>
        <div
          className={`max-h-[36rem] transition-all duration-700 h-[60dvh] md:h-fit my-4 md:my-6 px-4 md:px-6 flex flex-col gap-6 overflow-y-scroll md:overflow-y-auto pb-5 md:pb-0`}
        >
          <h1
            className={`text-[#363f4a] text-lg ${metroFont.className}`}
          >
            Wir schätzen Ihre Privatsphäre.
          </h1>

          <div className='flex flex-col gap-3 text-sm'>
            <p>
              Wir benötigen Ihre Zustimmung, bevor Sie unsere Website
              weiter besuchen können. Falls Sie unter 16 Jahre alt
              sind und Ihre Zustimmung zu freiwilligen Diensten geben
              möchten, müssen Sie Ihre Erziehungsberechtigten um
              Erlaubnis bitten.
            </p>

            <p>
              Wir verwenden Cookies und andere Technologien auf
              unserer Website. Einige von ihnen sind essenziell,
              während andere uns helfen, diese Website und Ihre
              Erfahrung zu verbessern. Personenbezogene Daten können
              verarbeitet werden (z. B. IP-Adressen), z. B. für
              personalisierte Anzeigen und Inhalte oder Anzeigen- und
              Inhaltsmessung. Weitere Informationen über die
              Verwendung Ihrer Daten finden Sie in unserer
              Datenschutzerklärung. Sie können Ihre Auswahl jederzeit
              unter Einstellungen widerrufen oder anpassen.
            </p>

            <p>
              Mit einem Klick auf Cookies akzeptieren, stimmen Sie der
              Verwendung aller Cookies zu.
            </p>
          </div>

          {/* options buttons */}
          <div className='flex flex-col gap-3 md:flex-row md:gap-4'>
            {cookieOptionsButtons.map((button, index) => (
              <button
                key={index}
                className='bg-[#eff8f8] hover:bg-[#005859] text-[#005859] hover:text-white transition-colors duration-300 py-1 md:py-[0.4rem] md:px-4 rounded-full text-sm font-[500]'
                onClick={() => cookieAcceptanceHandler(button.id)}
              >
                {button.text}
              </button>
            ))}
          </div>

          {/* box footer */}
          <div className='flex gap-2 items-center'>
            {footerLinks.map((link, index) => (
              <Fragment key={index}>
                {index !== 0 && (
                  <span className='h-3 w-[1px] bg-[#8e959d]'></span>
                )}
                <Link
                  href={link.href}
                  className='text-[0.7rem] text-[#6f7680] hover:text-black/80 transition-colors duration-300'
                >
                  {link.text}
                </Link>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CookieBox;
