import { Metadata } from 'next';

import CookieContent from './CookieContent';

export const metadata: Metadata = {
  title: 'Ambulanz - Cookie',
  description: 'Cookieeinstellungen der Systemica Ambulanz GmbH',
};

const Cookie = () => <CookieContent />

export default Cookie;
