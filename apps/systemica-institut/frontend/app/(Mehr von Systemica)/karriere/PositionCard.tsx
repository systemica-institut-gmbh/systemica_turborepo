import Image from "next/image";

import { OpenPositionType } from "@interfaces/index";
import locationIcon from "@/public/images/icons/location.svg";
import timeIcon from "@/public/images/icons/time.svg";
import suitcaseIcon from "@/public/images/icons/suitcase.svg";
import NavLink from "@components/custom/NavLink";

const PositionCard = ({ position }: { position: OpenPositionType }) => {
    return (
        <div className="grid gap-5 rounded-xl bg-[#fff] p-4 md:p-6 md:text-lg">
            <h3 className="font-bold text-[#363f4a] md:text-xl">{position.title}</h3>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 [&_span]:flex [&_span]:items-center [&_span]:gap-2">
                <span>
                    <Image src={locationIcon} alt="location icon" />
                    {position.location}
                </span>
                <span>
                    <Image src={timeIcon} alt="time icon" />
                    {position.date}
                </span>
                <span>
                    <Image src={suitcaseIcon} alt="suitcase icon" />
                    {position.positionType}
                </span>
            </div>

            <p>{position.description}</p>

            <NavLink text="Bewerbung" target="_self" href={`/karriere/${position.id}`} inline />
        </div>
    );
};

export default PositionCard;
