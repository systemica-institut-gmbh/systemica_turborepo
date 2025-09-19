import { Metadata } from "next";
import { getCurriculum, getCurriculumMetadata, getWorkshop, getWorkshopMetadata } from "@/utils/api";
import { notFound } from "next/navigation";

type MetadataProps = {
    searchParams: Promise<{ eventId?: string }>;
};

export const generateMetadata = async ({ searchParams }: MetadataProps): Promise<Metadata> => {
    try {
        const { eventId } = await searchParams;
        const workshop = await getWorkshop(eventId as string);
        return getWorkshopMetadata(workshop);
    } catch (e) {
        notFound();
    }
};

const Workshop = () => {
    return (
        <div className="grid gap-2 bg-[#fff] pb-12">
            {/* @ts-ignore */}
            <systemica-event />
        </div>
    );
};

export default Workshop;
