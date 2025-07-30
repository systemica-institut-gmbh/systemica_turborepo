const PingAnimation = ({
  position = '-top-1 -right-4',
}: {
  position?: string;
}) => {
  return (
    <span className={`absolute ${position}`}>
      <span className='relative flex h-[0.6rem] w-[0.6rem]'>
        <span className='vibrator absolute inline-flex h-full w-full rounded-full bg-[#ff0b82]'></span>
        <span className='relative inline-flex rounded-full h-[0.6rem] w-[0.6rem] bg-[#ff0b82]'></span>
      </span>
    </span>
  );
};

export default PingAnimation;
