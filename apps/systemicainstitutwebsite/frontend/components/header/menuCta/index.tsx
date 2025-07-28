'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const classNames = 'font-[500] duration-[1.6s] delay-1000';
const content1 = (
  <>
    Sie möchten Psychotherapeut:in werden? Lernen Sie{' '}
    <Link href={'/systemica'} className={classNames}>
      Systemica
    </Link>{' '}
    an unseren Infoabenden kennen oder kontaktieren Sie uns
    telefonisch unter{' '}
    <Link href={'tel:073171886240'} className={classNames}>
      0731 718 862 40
    </Link>
    .
  </>
);

const content2 = (
  <>
    Falls Sie uns kontaktieren möchten oder Fragen zu Anfahrt haben,
    erreichen Sie uns telefonisch unter{' '}
    <Link href={'tel:073171886240'} className={classNames}>
      0731 718 862 40
    </Link>
    .
  </>
);

const content3 = (
  <>
    Sie möchten Fachsychotherapeut:in werden oder suchen externe
    Theorie und Selbsterfahrung? Lernen Sie{' '}
    <Link href={'/systemica'} className={classNames}>
      Systemica
    </Link>{' '}
    an unseren Infoabenden kennen.
  </>
);

const content4 = (
  <>
    Ihnen ist etwas unklar oder Ihnen fehlt noch eine Anlage?{' '}
    <Link href={'/kontakt'} className={classNames}>
      Kontaktieren
    </Link>{' '}
    Sie uns oder rufen Sie uns telefonisch unter der{' '}
    <Link href={'tel:073171886240'} className={classNames}>
      0731 718 862 40
    </Link>{' '}
    an.
  </>
);

const MenuCTA = ({
  content = 1,
  transform = true,
}: {
  content?: number;
  transform?: boolean;
}) => {
  // only apply animation of the cta is set to animate
  const [ctaIsVisible, setCtaIsVisible] = useState(!transform);
  let [ctaTheme, setCtaTheme] = useState(
    'bg-[#1e9091] text-white [&_a]:text-white'
  );

  useEffect(() => {
    setCtaIsVisible(() => true);
    setTimeout(() => {
      setCtaTheme(
        () => 'bg-[#e2f2f2] text-[#363f4a] [&_a]:text-[#1e9091]'
      );
    }, 2500);
  }, []);

  return (
    <div
      className={`${
        ctaIsVisible ? 'translate-y-0' : '-translate-y-full'
      } transition-all duration-[1.6s] ${ctaTheme} delay-1000 w-full z-10 text-sm leading-5 tracking-normal mb-8 mt-2 md:-mt-3 px-2 py-3 md:py-4 text-center`}
    >
      {content === 1
        ? content1
        : content === 2
        ? content2
        : content === 3
        ? content3
        : content4}
    </div>
  );
};

export default MenuCTA;
