import { VideoCardType } from "@interfaces/index";
import VideoCard from "../../../app/(Systemica)/systemisch-erleben/VideoCard";

const CarouselVideoCard = ({ card }: { card: VideoCardType }) => {
    return (
        <div className="mr-8 md:mr-0">
            <VideoCard video={card} />
        </div>
    );
};

export default CarouselVideoCard;
