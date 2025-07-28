import {Metadata} from 'next';
import {getCurriculum, getCurriculumMetadata} from "@/utils/api";
import {notFound} from "next/navigation";



export const generateMetadata = async ({searchParams}: MetadataProps): Promise<Metadata> => {

    const {curriculumId} = await searchParams;

    try {
        const curriculum = await getCurriculum(curriculumId as string);
        return getCurriculumMetadata(curriculum);
    } catch (e) {
        notFound();
    }
}

const Curriculum = () => {
    return (
        <div className='bg-[#fff] pb-12 grid gap-2'>
            <systemica-event />
        </div>
    );
};

export default Curriculum;
