'use client';

import Heading from '@/components/custom/Heading';
import Paragraph from '@/components/custom/Paragraph';
import { GridSectionsDataType } from '@/interfaces';
import { Fragment, useState } from 'react';

import CustomSwitch from './CustomSwitch';
import { saveCookies } from '@/components/cookieBox';

const cookieOptionsButtons = [
  {
    text: 'Cookies akzeptieren',
    id: 'acceptCookies',
  },
  {
    text: 'Cookies ablehnen',
    id: 'rejectCookies',
  },
];

const essentialCookieCards = {
  cols: ['Cookie', 'Domain', 'Gültigkeit'],
  rows: [['XSRF-TOKEN', 'systemica-ambulanz.de', '1h']],
};

const externalCookieCards = {
  cols: ['Cookie', 'Domain', 'Gültigkeit', 'Action'],
  rows: [
    [
      'Google Analytics',
      'systemica-ambulanz.de',
      '1 Jahr(e) 1 Monat(e)',
    ],
  ],
};

const SimpleButton = ({
  text,
  onClick,
}: {
  text: string;
  onClick: () => void;
}) => (
  <button
    className='bg-[#1e9091] hover:bg-[#005859] text-white transition-colors duration-300 py-2 px-4 md:py-3 md:px-4 rounded-full text-sm font-[500] mt-3 mb-6'
    onClick={onClick}
  >
    {text}
  </button>
);

const SimpleShadowCard = ({ text }: { text: string }) => (
  <span className='bg-white shadow-[0px_0px_10px_0px_rgba(20,20,20,0.1)] p-3 md:p-4 rounded-lg text-[#1e9091] text-sm font-[500] text-nowrap'>
    {text}
  </span>
);

const CookieContent = () => {
  const [essentialCookiesVisible, setEssentialCookiesVisible] =
    useState(false);
  const [externalCookiesVisible, setExternalCookiesVisible] =
    useState(false);

  const gridSectionsData: GridSectionsDataType = [
    {
      type: 'paragraph',
      title: 'Cookieeinstellungen',
      size: 'md:text-lg',
      paragraphs: [
        <>
          Wir benötigen Ihre Zustimmung, bevor Sie unsere Website
          weiter besuchen können. Falls Sie unter 16 Jahre alt sind
          und Ihre Zustimmung zu freiwilligen Diensten geben möchten,
          müssen Sie Ihre Erziehungsberechtigten um Erlaubnis bitten.
        </>,
        <>
          Wir verwenden Cookies und andere Technologien auf unserer
          Website. Einige von ihnen sind essenziell, während andere
          uns helfen, diese Website und Ihre Erfahrung zu verbessern.
          Personenbezogene Daten können verarbeitet werden (z. B.
          IP-Adressen), z. B. für personalisierte Anzeigen und Inhalte
          oder Anzeigen- und Inhaltsmessung. Weitere Informationen
          über die Verwendung Ihrer Daten finden Sie in unserer
          Datenschutzerklärung. Sie können Ihre Auswahl jederzeit
          unter Einstellungen widerrufen oder anpassen.
        </>,
        <>
          Mit einem Klick auf Cookies akzeptieren, stimmen Sie der
          Verwendung aller Cookies zu.
        </>,
        <>
          <div className='flex flex-wrap gap-3 md:gap-4'>
            {cookieOptionsButtons.map((button, index) => (
              <SimpleButton
                key={index}
                text={button.text}
                onClick={() => saveCookies(button.id)}
              />
            ))}
          </div>
        </>,
      ],
    },
    {
      type: 'paragraph',
      title: 'Essenzielle Cookies',
      size: 'md:text-lg',
      paragraphs: [
        <>
          Essenzielle Cookies ermöglichen grundlegende Funktionen und
          sind für die einwandfreie Funktion der Website erforderlich.
          Essenzielle Cookies sind dauerhaft aktiv und können nicht
          abgelehnt werden.
        </>,
        <>
          <SimpleButton
            text='Cookies anzeigen'
            onClick={() =>
              setEssentialCookiesVisible(!essentialCookiesVisible)
            }
          />
        </>,
        <>
          <div
            className={`tabs-container md:max-w-6xl mx-auto ${
              essentialCookiesVisible ? 'flex' : 'hidden'
            } gap-4 sm:gap-5 overflow-x-scroll no-scrollbar px-2 pb-5`}
          >
            {/* map over cookieCards and display rows in shadowboxes */}
            {essentialCookieCards.rows.map((tab, index) => (
              <Fragment key={index}>
                {tab.map((cell, index) => (
                  <div key={index} className='flex flex-col gap-3'>
                    <h5 className='text-[#363f4a] text-sm font-[500] md:font-semibold w-44'>
                      {essentialCookieCards.cols[index]}
                    </h5>
                    <SimpleShadowCard text={cell} />
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </>,
      ],
    },
    {
      type: 'paragraph',
      title: 'Externe Cookies',
      size: 'md:text-lg',
      paragraphs: [
        <>
          Cookies oder andere Inhalte von Drittanbietern wie Video-
          und/oder Social-Media-Plattformen sind standardmäßig
          blockiert. Die von uns verwendeten Externen Cookies können
          Sie individuell oder allgemein akzeptieren.
        </>,
        <>
          <SimpleButton
            text='Cookies anzeigen'
            onClick={() =>
              setExternalCookiesVisible(!externalCookiesVisible)
            }
          />
        </>,
        <>
          <div
            className={`tabs-container md:max-w-6xl mx-auto ${
              externalCookiesVisible ? 'flex' : 'hidden'
            } gap-4 sm:gap-5 overflow-x-scroll no-scrollbar px-2 pb-5`}
          >
            {/* map over cookieCards and display rows in shadowboxes */}
            {externalCookieCards.rows.map((tab, index) => (
              <Fragment key={index}>
                {tab.map((cell, index) => (
                  <div key={index} className='flex flex-col gap-3'>
                    <h5 className='text-[#363f4a] text-sm font-[500] md:font-semibold w-44'>
                      {externalCookieCards.cols[index]}
                    </h5>
                    <SimpleShadowCard text={cell} />
                  </div>
                ))}

                <div key={index} className='flex flex-col gap-3'>
                  <h5 className='text-[#363f4a] text-sm font-[500] md:font-semibold w-20'>
                    {externalCookieCards.cols[3]}
                  </h5>
                  <CustomSwitch />
                </div>
              </Fragment>
            ))}
          </div>
        </>,
      ],
    },
  ];

  return (
    <div>
      <div className='mt-10 md:mt-5 px-4 pt-2 w-screen max-w-6xl mx-auto'>
        <div className='max-w-xl mb-10 md:px-2'>
          <Heading
            text={'Cookies'}
            size='text-3xl'
            mdSize='md:text-5xl md:leading-[4rem]'
          />

          <p className=''>Wir schätzen Ihre Privatsphäre.</p>
        </div>
      </div>

      <div className='max-w-6xl mx-auto pb-12 lg:pb-32'>
        {gridSectionsData.map((section, index) => {
          switch (section.type) {
            case 'paragraph':
              return (
                <div
                  key={index}
                  className='max-w-3xl px-4 md:px-6 mb-5 [&_h2]:mb-3 [&_h2]:-mt-2 md:[&_h2]:mb-4 lg:[&_h2]:mb-4 md:[&_h2]:pt-6 md:[&_h2]:leading-7'
                >
                  <Heading
                    text={section.title}
                    size='text-lg md:text-xl'
                    tag='h2'
                  />

                  <div className='flex flex-col gap-3'>
                    {section.paragraphs.map((paragraph, index) => (
                      <Paragraph key={index} text={paragraph} />
                    ))}
                  </div>
                </div>
              );
            default:
              break;
          }
        })}
      </div>
    </div>
  );
};

export default CookieContent;
