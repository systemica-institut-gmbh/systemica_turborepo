import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

import rightArrow from '@/public/images/icons/right-arrow-blue-obtuse.svg';

const NavLink = ({
  text = 'Navigation',
  href,
  icon = rightArrow,
  inline = false,
  color = 'text-[#005859]',
  target = '_blank',
}: {
  text?: string;
  href: string;
  icon?: StaticImageData;
  target?: string;
  inline?: boolean;
  color?: string;
}) => {
  return (
    <span>
      <Link
        href={href}
        target={target}
        className={`font-[500] flex items-center gap-2 ${color} hover:underline`}
      >
        <span>
          {text}
          {inline && (
            <Image
              src={icon}
              className='inline-block ml-1 h-3'
              // className='inline-block ml-1 h-2 md:h-3'
              alt='right-chevron'
            />
          )}
        </span>
        {!inline && (
          <Image
            src={icon}
            alt='right-chevron'
            className='ml-1 h-3'
            // className='ml-1 h-2 md:h-3'
          />
        )}
      </Link>
    </span>
  );
};

export default NavLink;
