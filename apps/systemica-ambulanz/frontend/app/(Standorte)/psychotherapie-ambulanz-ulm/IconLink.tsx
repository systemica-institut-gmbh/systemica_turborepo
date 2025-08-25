import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';

const IconLink = ({
  text,
  href,
  icon,
  color,
}: {
  text: string;
  href: string;
  icon: StaticImageData;
  color?: string;
}) => {
  return (
    <Link
      href={href}
      className={`flex items-center justify-start gap-4 ${color}`}
    >
      <span>
        <Image src={icon} alt={'icon link'} />
      </span>
      <span>{text}</span>
    </Link>
  );
};

export default IconLink;
