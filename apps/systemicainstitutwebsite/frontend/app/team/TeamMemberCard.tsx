import Image from 'next/image';

import { TeamMemberType } from '@/interfaces';
import avatarImg from '@/public/images/icons/team-member-avatar.png';

const TeamMemberCard = ({ member }: { member: TeamMemberType }) => {
  return (
    <div className='bg-[#F8F9fA] rounded-lg max-w-md text-center flex flex-col gap-5'>
      <span
        className={`grid place-items-center mx-auto rounded-t-lg w-full h-fit ${
          member.avatar ? '' : 'md:h-[21.5rem] p-4 md:p-0'
        }`}
      >
        <Image
          src={member.avatar || avatarImg}
          alt={member.name}
          className={`${
            member.avatar ? 'w-full' : 'w-[80%] md:w-[80%] mt-auto'
          } w-full rounded-t-lg object-cover`}
        />
      </span>

      <div className='flex flex-col gap-1 items-center px-10 md:px-5 py-5 mb-5'>
        <h5 className='font-bold text-[#005859]'>
          {member.department}
        </h5>
        <p className='font-bold text-[#363f4A] mt-2'>{member.name}</p>
        <p>{member.title}</p>
      </div>
    </div>
  );
};

export default TeamMemberCard;
