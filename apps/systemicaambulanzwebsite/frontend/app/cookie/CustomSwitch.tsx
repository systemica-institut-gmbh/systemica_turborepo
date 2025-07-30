import { useEffect, useState } from 'react';
import { styled, Switch, SwitchProps } from '@mui/material';
import { getCookie } from 'cookies-next';

import { saveCookies } from '@/components/cookieBox';

const IOSSwitch = styled((props: SwitchProps) => (
  <Switch
    focusVisibleClassName='.Mui-focusVisible'
    disableRipple
    {...props}
  />
))(({ theme }) => ({
  width: 54,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(27px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor:
          theme.palette.mode === 'dark' ? '#1e9091' : '#1e9091',
        opacity: 1,
        border: 0,
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#1e9091',
      border: '6px solid #fff',
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color:
        theme.palette.mode === 'light'
          ? theme.palette.grey[100]
          : theme.palette.grey[600],
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22,
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor:
      theme.palette.mode === 'light' ? '#E9E9EA' : '#39393D',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
  },
}));

const CustomSwitch = () => {
  const [hasAcceptedGoogleAnalytics, setHasAcceptedGoogleAnalytics] =
    useState(false);

  useEffect(() => {
    getCookie('ambulanz-acceptedCookies') === 'true' &&
      setHasAcceptedGoogleAnalytics(true);
  }, []);

  return (
    <span
      className='flex items-center gap-2 h-full'
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      <IOSSwitch
        id='my-switch'
        checked={hasAcceptedGoogleAnalytics}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          const isChecked = e.target.checked;
          setHasAcceptedGoogleAnalytics(isChecked);

          isChecked
            ? saveCookies('acceptCookies')
            : saveCookies('rejectCookies');
        }}
      />
    </span>
  );
};

export default CustomSwitch;
