import Image from "next/image";

import { FacilityType } from "@interfaces/index";
import organizationIcon from "@/public/images/icons/organization.png";
import NavLink from "@components/custom/NavLink";
import externalLinkDarkIcon from "@/public/images/icons/external-link-dark.svg";

const FacilityCard = ({ facility }: { facility: FacilityType }) => {
    return (
        <div className="flex max-w-md flex-col gap-5 rounded-lg bg-[#F8F9fA] p-5 md:px-5">
            <span className="mb-4 grid w-[40%] place-items-center">
                <Image src={organizationIcon} alt="organization icon" className="w-full" />
            </span>

            <div className="flex flex-col gap-1">
                <h5 className="font-bold text-[#363f4a]">{facility.name}</h5>
                <p className="mt-2">{facility.leader}</p>
            </div>

            <div className="mt-auto">
                <NavLink
                    href={facility.website}
                    text="Mehr erfahren"
                    icon={externalLinkDarkIcon}
                    color="text-[#005859]"
                />
            </div>
        </div>
    );
};

export default FacilityCard;
