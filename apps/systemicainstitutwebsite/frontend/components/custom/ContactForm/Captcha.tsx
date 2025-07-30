'use client';

import { useEffect, useState } from 'react';

import Heading from '../Heading';
import { TextField } from '@mui/material';
import Link from 'next/link';

// func to generate random number
const gen2RandomNums = () => {
  return [
    Math.floor(Math.random() * 10),
    Math.floor(Math.random() * 10),
  ];
};

const Captcha = ({
  formIsReady,
  userCaptchaInput,
  setUserCaptchaInput,
  setCaptchError,
  hasAgreedtoAGB,
  setHasAgreedtoAGB,
}: {
  formIsReady: boolean;
  userCaptchaInput: string;
  setUserCaptchaInput: (val: string) => void;
  setCaptchError: (val: boolean) => void;
  hasAgreedtoAGB: boolean;
  setHasAgreedtoAGB: (val: boolean) => void;
}) => {
  const [randNums, setRandNums] = useState([0, 0]);

  useEffect(() => {
    setRandNums(gen2RandomNums());
  }, []);

  useEffect(() => {
    if (
      userCaptchaInput ===
        randNums.reduce((a, b) => a + b, 0).toString() &&
      hasAgreedtoAGB
    ) {
      setCaptchError(false);
    } else {
      setCaptchError(true);
    }
  }, [hasAgreedtoAGB, randNums, setCaptchError, userCaptchaInput]);

  return (
    <>
      {/* checkbox to agree to agb */}
      <div className='mt-4'>
        <label className='flex items-center gap-2 mt-2'>
          <input
            type='checkbox'
            className='w-4 h-4 accent-[#1e9091]'
            onChange={(e) => {
              setHasAgreedtoAGB(e.target.checked);
            }}
            checked={hasAgreedtoAGB}
          />
          <span className='text-sm md:text-lg'>
            Ich akzeptiere die{' '}
            <Link
              href={'/agb'}
              target='_blank'
              className='text-[#1e9091]'
              title='Ich akzeptiere die AGB.'
            >
              AGB
            </Link>.
          </span>
        </label>
      </div>

      {formIsReady && !hasAgreedtoAGB && (
        <div className='border border-red-500 bg-red-50 text-red-600 text-sm p-4 mt-2'>
          Dieses Feld ist ein Pflichtfeld.
        </div>
      )}

      {/* captcha */}
      <div className='mt-4 md:mt-0'>
        <Heading
          text={'Bitte berechnen Sie das Ergebnis:'}
          size='text-lg'
          mdSize='text-xl'
        />

        <div className='text-lg md:text-xl text-[#363f4a] font-semibold flex items-center gap-4'>
          <span>{`${randNums[0]} + ${randNums[1]}`}</span>
          <span>=</span>
          <TextField
            variant='outlined'
            size='medium'
            className='w-16'
            value={userCaptchaInput}
            onChange={(e) => setUserCaptchaInput(e.target.value)}
            sx={{ bgcolor: 'white' }}
          />
        </div>

        {formIsReady &&
          userCaptchaInput !==
            randNums.reduce((a, b) => a + b, 0).toString() && (
            <div className='border border-red-500 bg-red-50 text-red-600 text-sm p-4 mt-2'>
              Captcha fehlgeschlagen. Bitte erneut versuchen.
            </div>
          )}
      </div>
    </>
  );
};

export default Captcha;
