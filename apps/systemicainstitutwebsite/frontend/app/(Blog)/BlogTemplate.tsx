'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import MainBlueSection from '@/components/custom/MainBlueSection';
import linkIcon from '@/public/images/icons/link.png';
import { metroFont } from '@/utils/fonts';
import { BlogType } from '@/interfaces';

import sabinaHaaseImg from '@/public/images/people/sabina-haase.png';
import { formatDate } from '@/utils/lib';

const BlogTemplate = ({ blog }: { blog: BlogType }) => {
  const [copySuccess, setCopySuccess] = useState('');

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopySuccess('kopiert!');
      setTimeout(() => setCopySuccess(''), 2000);
    });
  };

  return (
    <>
      <div className='-mt-8 sm:-mt-8 w-screen overflow-x-hidden'>
        <div className='w-screen h-[30vw] min-h-[230px] max-h-[500px] overflow-hidden'>
          <Image
            src={blog.mainSection.image || blog.coverImage}
            alt={blog.title}
            className='h-full w-full object-cover object-right'
          />
        </div>

        <section className='w-fit max-w-3xl mx-auto flex flex-col gap-5 text-center mt-10 md:mt-16'>
          <span>{formatDate(blog.date)}</span>
          <h1
            className={`px-4 font-bold text-[#363f4a] text-2xl md:text-4xl ${metroFont.className}`}
          >
            {blog.title}
          </h1>
          <h3 className={`text-lg font-[500] -mt-2`}>
            {blog.subTitle}
          </h3>

          <div className='flex gap-3 items-center w-fit mx-auto'>
            {blog.socialLinks.map((link, index) => (
              <Link href={link.url} target='_blank' key={index}>
                <Image
                  src={link.icon}
                  alt={link.text}
                  className='w-4 h-auto'
                />
              </Link>
            ))}
            <span
              className='copy-link cursor-pointer'
              onClick={copyToClipboard}
              title={copySuccess ? 'Kopiert!' : 'Link kopieren'}
            >
              <Image
                src={linkIcon}
                alt={'Link'}
                className='w-4 h-auto'
              />
            </span>
          </div>

          <span
            className={`text-sm text-green-500 h-3 ${
              copySuccess ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {copySuccess}
          </span>
        </section>

        <section className='flex flex-col gap-6 p-4 my-10 md:my-16 max-w-3xl mx-auto'>
          <h2
            className={`text-2xl font-bold text-[#363f4a] md:text-3xl ${metroFont.className}`}
          >
            {blog.mainSection.title}
          </h2>
          <p>{blog.mainSection.text}</p>

          <div className='mt-10 rounded-md h-[30rem] overflow-hidden'>
            {blog.mainSection.image && (
              <Image
                src={blog.mainSection.image}
                alt={blog.mainSection.title as string}
                className='object-cover w-full h-full'
              />
            )}
          </div>
          {blog.mainImageCaption && (
            <span className='text-sm text-left'>
              {blog.mainImageCaption}
            </span>
          )}
        </section>

        <section className='bg-[#007576] py-10'>
          <MainBlueSection
            section={blog.mainBlueSection}
            colors='bg-[#007576] text-[#fff]'
          />
        </section>

        <section className='max-w-3xl mx-auto my-10 md:my-20'>
          {blog.paragraphs.map((paragraph, index) => (
            <div key={index} className='p-4'>
              <h2 className='text-2xl font-bold text-[#363f4a] md:text-3xl'>
                {paragraph.title}
              </h2>

              <p className='mt-4'>{paragraph.text}</p>
            </div>
          ))}
        </section>

        <section className='p-4 max-w-3xl mx-auto'>
          <h2 className='text-2xl mb-4 font-bold text-[#363f4a] md:text-3xl'>
            Kontakt
          </h2>

          <div className='bg-[#f2f4f5] p-4 pb-0 pr-0 rounded-xl flex gap-3'>
            <div className='text-sm md:text-lg'>
              <h4 className='text-lg font-bold text-[#363f4a]'>
                {/* {blog.sectionCard.personName} */}
                Frau Haase
              </h4>
              <p className='mt-2'>{blog.sectionCard.text}</p>

              <div className='my-5 grid gap-2'>
                {blog.sectionCard.links.map((link, index) => (
                  <Link
                    key={index}
                    href={link.href}
                    className='flex items-center justify-start gap-4'
                  >
                    <span>
                      <Image src={link.icon} alt={link.altText} />
                    </span>
                    <span className='text-[#1e9091]'>
                      {link.text}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className='self-end'>
              {blog.sectionCard.image && (
                <Image
                  // src={blog.sectionCard.image}
                  src={sabinaHaaseImg}
                  alt={blog.sectionCard.personName as string}
                  className='object-contain'
                />
              )}
            </div>
          </div>

          <section className='max-w-3xl mx-auto my-10 md:my-16'>
            <hr className='my-14' />

            <div className='flex gap-3 items-center w-fit mx-auto'>
              {blog.socialLinks.map((link, index) => (
                <Link href={link.url} target='_blank' key={index}>
                  <Image
                    src={link.icon}
                    alt={link.text}
                    className='w-4 h-auto'
                  />
                </Link>
              ))}
              <span
                className='copy-link cursor-pointer'
                onClick={copyToClipboard}
                title={copySuccess ? 'Kopiert!' : 'Link kopieren'}
              >
                <Image
                  src={linkIcon}
                  alt={'Link'}
                  className='w-4 h-auto'
                />
              </span>
            </div>
          </section>
        </section>
      </div>
    </>
  );
};

export default BlogTemplate;
