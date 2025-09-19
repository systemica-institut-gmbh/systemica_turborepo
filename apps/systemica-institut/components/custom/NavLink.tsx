import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

import rightChevron from '@/public/images/icons/Path.svg';
// import rightChevron from '@/public/images/icons/right-chevron.svg';

const NavLink = ({
  text = 'Navigation',
  href,
  icon = rightChevron,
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
          <span>{text}</span>
          {inline && (
            <Image
              src={icon}
              className='inline-block ml-1 h-[0.55rem] w-auto object-fit'
              // className='inline-block md:ml-2 h-2 md:h-3'
              alt='right-chevron'
            />
          )}
          {!inline && (
            <Image
              src={icon}
              alt='right-chevron'
              className='inline-block ml-1 h-3 w-auto'
              // className='md:ml-2 h-2 md:h-3'
            />
          )}
        </span>
      </Link>
    </span>
  );
};

export default NavLink;
