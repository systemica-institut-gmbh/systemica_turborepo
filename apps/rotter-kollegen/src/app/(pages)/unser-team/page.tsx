import React from "react";

import { Card } from "@/components/unser-team/card";
import { teamMembers } from "@/config/team-members";

function page() {
    return (
        <div className={"mt-24 min-h-screen md:mt-40 md:px-24"}>
            <h1
                className={
                    "text-primary-text font-serif text-xl font-bold leading-tight tracking-tight md:text-2xl lg:text-3xl"
                }
            >
                Teammitglieder
            </h1>
            <div className={"mt-10 flex flex-wrap items-start gap-6 sm:grid-cols-2 md:mt-10 md:gap-4 lg:grid-cols-4"}>
                {teamMembers.map((member, index) => (
                    <Card
                        key={index}
                        id={member.id}
                        name={member.name}
                        title={member.title}
                        location={member.location}
                        image={member.image}
                    />
                ))}
            </div>
        </div>
    );
}

export default page;
