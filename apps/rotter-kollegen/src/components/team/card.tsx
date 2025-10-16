import Image from "next/image";
import Link from "next/link";

interface ITeamMember {
    id: string;
    name: string;
    title: string;
    location: string;
    image: string;
}

const Card = (iTeamMember: ITeamMember) => (
    <div className={"group flex flex-col"}>
        <Link href={`team/${iTeamMember.id}`}>
            <div className={"relative h-[264px] w-[264px]"}>
                <Image
                    src={iTeamMember.image}
                    alt={iTeamMember.title}
                    fill
                    className={"object-cover"}
                    sizes="(max-width: 768px) 50vw, 264px"
                    quality={75}
                    loading={"lazy"}
                />
            </div>
        </Link>
        <div className={"mt-2 flex flex-col gap-1"}>
            <Link href={`team/${iTeamMember.id}`}>
                <h3 className={"text-md text-primary-text font-bold uppercase"}>{iTeamMember.name}</h3>
                <p className={"text-secondary-text text-base leading-5"}>{iTeamMember.title}</p>
            </Link>
            <Link href={`standort/${iTeamMember.location.toLowerCase()}`}>
                <p className={"text-secondary-text text-base leading-5"}>{iTeamMember.location}</p>
            </Link>
        </div>
    </div>
);

export { Card };
