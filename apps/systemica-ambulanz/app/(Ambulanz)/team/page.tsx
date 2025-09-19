import PsychotherapieTeam from "../psychotherapie-team/page";
import { generateMetadataFactory } from "@rrfo/seo/nextjs";
import { createPageMetadata } from "@/config/seo";

const currYear = new Date().getFullYear();

export const generateMetadata = generateMetadataFactory(async () => {
    const title = `Best Psychotherapie Team | Systemica Ambulanz ${currYear}`;
    const description =
        "Unser Psychotherapie Team für Ihre psychotherapeutische Behandlung umfasst Psychologische Psychotherapeut:innen in Aus- und Weiterbildung.";

    return createPageMetadata(title, description);
}) as any;

const Team = () => {
    return <PsychotherapieTeam />;
};

export default Team;
