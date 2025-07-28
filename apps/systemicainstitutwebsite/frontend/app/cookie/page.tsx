import { Metadata } from 'next';

import CookieContent from './CookieContent';

export const metadata: Metadata = {
  title: 'Institut - Cookie',
  description: 'Cookieeinstellungen der Systemica Institut GmbH',
};

const Cookie = () => <CookieContent />

export default Cookie;
