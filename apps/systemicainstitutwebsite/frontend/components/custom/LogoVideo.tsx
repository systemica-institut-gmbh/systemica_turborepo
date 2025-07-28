interface LogoVideoProps {
  width?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  preload?: string;
  controls?: boolean;
  custonClasses?: string;
}

const SystemicaLogoVideo: React.FC<LogoVideoProps> = ({
  width = 'full',
  autoPlay = true,
  loop = true,
  muted = true,
  preload = 'none',
  controls = false,
  custonClasses = '',
}) => {
  return (
    <video
      width={width}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      preload={preload}
      controls={controls}
      className={custonClasses}
    >
      <source
        src='/videos/systemicaWhiteVideoLogo.mp4'
        type='video/mp4'
      />
      Your browser does not support the video tag.
    </video>
  );
};

export default SystemicaLogoVideo;
