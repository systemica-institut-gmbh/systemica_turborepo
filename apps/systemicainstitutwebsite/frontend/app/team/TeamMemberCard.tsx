import Image from "next/image";

import { TeamMemberType } from "@interfaces/index";
import avatarImg from "@/public/images/icons/team-member-avatar.png";

const TeamMemberCard = ({ member }: { member: TeamMemberType }) => {
    return (
        <div className="flex max-w-md flex-col gap-5 rounded-lg bg-[#F8F9fA] text-center">
            <span
                className={`mx-auto grid h-fit w-full place-items-center rounded-t-lg ${
                    member.avatar ? "" : "p-4 md:h-[21.5rem] md:p-0"
                }`}
            >
                <Image
                    src={member.avatar || avatarImg}
                    alt={member.name}
                    className={`${
                        member.avatar ? "w-full" : "mt-auto w-[80%] md:w-[80%]"
                    } w-full rounded-t-lg object-cover`}
                />
            </span>

            <div className="mb-5 flex flex-col items-center gap-1 px-10 py-5 md:px-5">
                <h5 className="font-bold text-[#005859]">{member.department}</h5>
                <p className="mt-2 font-bold text-[#363f4A]">{member.name}</p>
                <p>{member.title}</p>
            </div>
        </div>
    );
};

export default TeamMemberCard;
