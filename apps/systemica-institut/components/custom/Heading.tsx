import { metroFont } from '@/utils/fonts';

const Heading = ({
  text,
  tag = 'h2',
  size = 'text-3xl',
  mdSize = 'md:text-[2.8rem]',
}: {
  text: string | React.JSX.Element;
  tag?: string;
  size?: string;
  mdSize?: string;
}) => {
  return tag === 'h1' ? (
    <h1
      className={`${size} ${mdSize} md:leading-[3.2rem] md:pt-10 text-[#363f4a] mb-4 ${metroFont.className}`}
    >
      {text}
    </h1>
  ) : tag === 'h3' ? (
    <h3
      className={`${size} ${mdSize} md:leading-[3.2rem] md:pt-10 text-[#363f4a] mb-4 ${metroFont.className}`}
    >
      {text}
    </h3>
  ) : (
    <h2
      className={`${size} ${mdSize} md:leading-[3.2rem] md:pt-10 text-[#363f4a] mb-4 ${metroFont.className}`}
    >
      {text}
    </h2>
  );
};

export default Heading;
