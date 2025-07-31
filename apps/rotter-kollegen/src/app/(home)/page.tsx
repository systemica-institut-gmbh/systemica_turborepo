import React from "react";

import { Banner } from "@/components/banner";
import { TeamWithFour } from "@/components/team-with-four";
import { bannerDetails } from "@/config/nav";
import { teamMembers } from "@/config/team-members";
import HeroSection from "@/components/home/hero-section";

export default function Home() {
    return (
        <div className={"grid w-full space-y-14 overflow-x-hidden md:space-y-24 md:px-24"}>
            <HeroSection animatedText={"Privatpraxis für Psychotherapie, Beratung & Coaching."} />

            <Banner
                title={bannerDetails.title}
                description={bannerDetails.description}
                isGermany={true}
                buttonText={bannerDetails.buttonText}
                buttonUrl={bannerDetails.buttonUrl}
            />
            <TeamWithFour teamMembers={teamMembers} />
        </div>
    );
}
