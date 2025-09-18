import Link from 'next/link';

interface ButtonProps {
  text: string;
  href: string;
  bgColor?: string;
  textColor?: string;
}

const Button = ({
  text,
  href,
  bgColor = 'bg-[#005859]',
  textColor = 'text-[#fff]',
}: ButtonProps) => {
  return (
    <button type='button' className='font-semibold mt-4'>
      <Link
        href={href}
        className={`${bgColor} ${textColor} rounded-full px-8 py-3`}
      >
        {text}
      </Link>
    </button>
  );
};

export default Button;
