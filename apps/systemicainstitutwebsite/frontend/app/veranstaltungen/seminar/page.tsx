import { Metadata } from 'next';
import {getCurriculum, getCurriculumMetadata, getWorkshop, getWorkshopMetadata} from "@/utils/api";
import {notFound} from "next/navigation";

export const generateMetadata = async ({searchParams}: MetadataProps): Promise<Metadata> => {
    try {
        const {eventId} = await searchParams;
        const workshop = await getWorkshop(eventId as string);
        return getWorkshopMetadata(workshop);
    } catch (e) {
        notFound();
    }
}

const Workshop = () => {
    return (
        <div className='bg-[#fff] pb-12 grid gap-2'>
            <systemica-event />
        </div>
    );
};

export default Workshop;
