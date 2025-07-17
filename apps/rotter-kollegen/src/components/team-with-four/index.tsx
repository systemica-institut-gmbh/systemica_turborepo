import Image from "next/image";

import { teamMembers } from "@/config/team-member";

const TeamWithFour = () => {
    return (
        <section className="py-10">
            <div className="flex flex-col gap-6 py-4 lg:py-8">
                <h2 className="text-3xl leading-tight tracking-tight md:text-4xl lg:text-6xl">
                    Das sind Rotter & Kollegen
                </h2>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
                {teamMembers.map((member) => (
                    <div key={member.name} className="group flex flex-col">
                        <Image
                            src={member.image}
                            alt={member.name}
                            width={320}
                            height={312}
                            className="object-contain"
                        />
                        <div className="mt-6 flex flex-col">
                            <h3 className="text-base font-normal uppercase">{member.name}</h3>
                            <p className="text-muted-foreground-subtle tracking-[-0.32px]">{member.title}</p>
                            <p className="text-muted-foreground mt-2 text-sm tracking-[-0.36px]">{member.location}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};
export { TeamWithFour };
