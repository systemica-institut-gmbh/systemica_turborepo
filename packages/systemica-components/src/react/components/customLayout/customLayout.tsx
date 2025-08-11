'use client';

import Header from '../header';

const pathsNotToShowCookieBox = ['/cookie'];

export default function CustomLayout({
  children,
  isInstitut,
  desktopLinks,
  logoSrc,
}: Readonly<{
  children: React.ReactNode;
  isInstitut: boolean;
  desktopLinks: { mobileMenuLinks?: any[]; desktopLinks: any[] };
  logoSrc: string;
}>) {
  return (
    <>
      {/* <ToastSetup /> */}
      {/* {!pathsNotToShowCookieBox.includes(pathname) && <CookieBox />} */}
      <Header isInstitut={isInstitut} desktopLinks={desktopLinks} logoSrc={logoSrc} />
      <main className="bg-[#F8F9Fa] pt-[3rem]">{children}</main>
      {/* <Footer /> */}
    </>
  );
}
