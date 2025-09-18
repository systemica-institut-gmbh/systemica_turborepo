import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import lockImg from '@/public/images/icons/lock.svg';

const links = [
  {
    text: 'Institut',
    href: 'https://systemica-institut.de/',
  },
  {
    text: 'Allgemeine Behandlungsbedingungen',
    href: '/allgemeine-behandlungsbedingungen',
  },
  {
    text: 'Kontakt',
    href: '/kontaktaufnahme-fur-uberweiserinnen',
  },
  {
    text: 'Datenschutz',
    href: '/datenschutzerklarung',
  },
  {
    text: 'Impressum',
    href: '/impressum',
  },
];

const FooterLinks = () => {
   return (
     <div className='p-[4vw] pt-0 sm:p-4 sm:pt-0'>
       {/* line divider */}
       <div className='max-w-6xl mx-auto bg-[#6f7680] h-px opacity-40 md:opacity-20'></div>

       <div className='text-[0.9rem] grid gap-6 mt-5 mb-5 md:gap-4 lg:flex lg:justify-between lg:text-sm max-w-6xl mx-auto'>
         <div className='flex gap-2 items-start md:justify-center w-fit'>
           <div className='w-5 md:w-4 inline-block h-fit mt-[0.1rem]'>
             <Image
               src={lockImg}
               alt='Secure lock'
               className='w-full inline-block'
             />
           </div>
           <span className='text-[#8e959d] leading-7'>
             SSL verschlüsselt - © Systemica Institut GmbH. Alle
             Rechte vorbehalten.
           </span>
         </div>

         <div className='flex flex-wrap gap-x-3 gap-y-2 items-center md:justify-center w-fit leading-4'>
           {links.map((link, index) => (
             <Fragment key={index}>
               {index !== 0 && (
                 <span className='h-3 w-[1px] bg-[#8e959d]'></span>
               )}
               <Link
                 href={link.href}
                 className='text-[#8e959d] font-normal'
               >
                 {link.text}
               </Link>
             </Fragment>
           ))}
         </div>
       </div>
     </div>
   );
};

export default FooterLinks;
