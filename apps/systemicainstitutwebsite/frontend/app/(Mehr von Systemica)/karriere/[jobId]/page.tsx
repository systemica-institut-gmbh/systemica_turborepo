import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { jobs, sectionCardData } from "./data";
import locationIcon from "@/public/images/icons/location.svg";
import timeIcon from "@/public/images/icons/time.svg";
import suitcaseIcon from "@/public/images/icons/suitcase.svg";
import Button from "@/components/custom/Button";
import Heading from "@/components/custom/Heading";
import leftChevron from "@/public/images/icons/left-chevron.svg";
import CustomFormAndCard from "@/components/custom/CustomFormAndCard";

export const metadata: Metadata = {
    title: "Institut - Karriere",
    description: "Karriere bei Systemica",
};

const SingleJob = async ({ params }: { params: Promise<{ jobId: string }> }) => {
    const { jobId } = await params;
    const job = jobs.find((job) => job.id === jobId);

    if (!job) {
        return <div>Job not found</div>;
    }

    return (
        <div className="-mt-[3rem] bg-[#fff] pt-10">
            <div className="mx-auto my-10 max-w-6xl p-4">
                <Link href="/karriere" className="flex items-center gap-2">
                    <span>
                        <Image src={leftChevron} alt="left-chevron" className="h-3" />
                    </span>
                    <span>Zurück zu den offenen Stellen</span>
                </Link>
            </div>

            <section className="m-4 mx-auto my-10 flex max-w-6xl flex-col justify-between gap-4 bg-[#f8f9fa] p-4 md:flex-row md:rounded-2xl">
                <div>
                    <Heading text={job.title} size="text-2xl" mdSize="md:text-4xl md:-mt-10" />

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 [&_span]:flex [&_span]:items-center [&_span]:gap-2">
                        <span>
                            <Image src={locationIcon} alt="location icon" />
                            {job.location}
                        </span>
                        <span>
                            <Image src={timeIcon} alt="time icon" />
                            {job.date}
                        </span>
                        <span>
                            <Image src={suitcaseIcon} alt="suitcase icon" />
                            {job.type}
                        </span>
                    </div>
                </div>

                <div className="mb-4">
                    <Button href="#bewerbung" text="Jetzt Bewerben" textColor="text-[#fff]" />
                </div>
            </section>

            <section className="mx-auto my-10 max-w-6xl md:mb-20 [&_h3]:font-bold [&_h3]:text-[#363f4a] md:[&_h3]:text-2xl md:[&_p]:text-lg">
                {job.description.map((paragraph, index) => (
                    <div key={index} className="max-w-3xl p-4">
                        <Heading text={paragraph.title} size="text-xl" mdSize="md:text-2xl" />

                        <div className="mt-4 md:text-lg">{paragraph.text}</div>
                    </div>
                ))}
            </section>

            <div id="bewerbung"></div>
            <CustomFormAndCard
                text="Bitte fügen Sie Ihrer Bewerbung Ihren Lebenslauf sowie
              weitere relevante Anlagen bei. Ein Motivationsschreiben
              ist nicht zwingend erforderlich."
                card={sectionCardData}
            />
        </div>
    );
};

export default SingleJob;
