import { OpenPositionType } from "@interfaces/index";
import PositionCard from "../../../app/(Mehr von Systemica)/karriere/PositionCard";

const CarouselCareerCard = ({ card }: { card: OpenPositionType }) => {
    return (
        <div className="mr-8 md:mr-0">
            <PositionCard position={card} />
        </div>
    );
};

export default CarouselCareerCard;
