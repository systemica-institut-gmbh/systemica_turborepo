import Link from 'next/link';

import { SiteLinkGroup } from '@/interfaces';

const LinkGroup = ({ group }: { group: SiteLinkGroup }) => {
  return (
    <div>
      <Link
        href={group.titleUrl}
        className='text-[#363f4a] font-semibold'
      >
        {group.title}
      </Link>

      <ul className='flex flex-col gap-2 md:gap-4 mt-2 md:mt-4'>
        {group.links.map((link, i) => (
          <li key={i}>
            <Link
              href={link.url}
              target={link.target ?? '_self'}
              className='text-[#1e9091]'
            >
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LinkGroup;
