'use client';

import { useEffect, useState } from 'react';

import Heading from '../Heading';
import { TextField } from '@mui/material';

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
}: {
  formIsReady: boolean;
  userCaptchaInput: string;
  setUserCaptchaInput: (val: string) => void;
  setCaptchError: (val: boolean) => void;
}) => {
  const [randNums, setRandNums] = useState([0, 0]);

  useEffect(() => {
    setRandNums(gen2RandomNums());
  }, []);

  const captchaChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setUserCaptchaInput(e.target.value);

    if (
      e.target.value ===
      randNums.reduce((a, b) => a + b, 0).toString()
    ) {
      setCaptchError(false);
    } else {
      setCaptchError(true);
    }
  };

  return (
    <div className='mt-4 md:mt-1'>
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
          onChange={(e) => captchaChangeHandler(e)}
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
  );
};

export default Captcha;
