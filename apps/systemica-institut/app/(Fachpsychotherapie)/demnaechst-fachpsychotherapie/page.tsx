import { Metadata } from "next";
import { createMetadata } from "@rrfo/seo/nextjs";
import { seoConfig } from "@/config/seo";

import Patientinnenportal from "../../veranstaltungen/page";
import Fachpsychotherapie from "../fachpsychotherapie/page";

export const metadata: Metadata = {
    title: "Institut - Demnächst Fachpsychotherapie",
    description: "Systemica Institut Demnächst Fachpsychotherapie",
};

const DemnaechstFachpsychotherapie = () => {
    return <Fachpsychotherapie />;
};

export default DemnaechstFachpsychotherapie;
