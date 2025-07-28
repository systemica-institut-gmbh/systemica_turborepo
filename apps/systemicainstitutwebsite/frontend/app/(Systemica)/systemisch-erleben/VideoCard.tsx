'use client';

import Image from 'next/image';

import { VideoCardType } from '@/interfaces';
import graduateIcon from '@/public/images/icons/graduate.svg';
import durationIcon from '@/public/images/icons/duration.svg';
import groupIcon from '@/public/images/icons/group.svg';
import bookStackIcon from '@/public/images/icons/book-stack.svg';
import SystemicaLogoVideo from '@/components/custom/LogoVideo';
import Heading from '@/components/custom/Heading';

import videoCoverImg from '@/public/images/photos/video-cover.png';
import videoPlayImg from '@/public/images/photos/video-play.svg';
import { useState } from 'react';

const VideoCard = ({ video }: { video: VideoCardType }) => {
  const [playClicked, setPlayClicked] = useState(false);

  return (
    <div className='p-3 md:p-7 border rounded-md flex flex-col gap-3 md:gap-5 [&_img]:inline'>
      {playClicked ? (
        <SystemicaLogoVideo
          autoPlay={true}
          loop={false}
          controls
          custonClasses='bg-[#d9d9d9] rounded-xl'
        />
      ) : (
        <div
          className='relative rounded-xl overflow-hidden cursor-pointer'
          onClick={() => setPlayClicked(true)}
        >
          <Image
            src={videoCoverImg}
            alt='video cover image'
            layout='responsive'
            width={1920}
            height={1080}
          />
          <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
            <Image src={videoPlayImg} alt='play video button' />
          </div>
        </div>
      )}
      <Heading
        text={video.title}
        size='text-lg leading-[1.3rem] mt-3 md:-mt-6'
        mdSize='md:text-lg md:leading-6 lg:leading-6 md:mb-0'
      />

      {/* speaker and duration */}
      <div className='flex gap-6 items-center font-[500]'>
        <span className='flex gap-x-2'>
          <Image src={graduateIcon} alt='graduate icon' />
          <span>{video.speaker}</span>
        </span>
        <span className='flex gap-x-2'>
          <Image src={durationIcon} alt='duration icon' />
          <span>{video.duration} min</span>
        </span>
      </div>

      <hr />

      {/* target group */}
      <div>
        <span className='flex gap-x-2'>
          <Image src={groupIcon} alt='3-person group icon' />
          <span className='font-[500]'>Zielgruppe</span>
        </span>

        <p className='leading-5 mt-3'>{video.targetGrp}</p>
      </div>

      <hr />

      {/* description */}
      <div>
        <span className='flex gap-x-2'>
          <Image src={bookStackIcon} alt='book stack icon' />
          <span className='font-[500]'>Beschreibung</span>
        </span>

        <p className='leading-6 mt-3'>{video.description}</p>
      </div>
    </div>
  );
};

export default VideoCard;
