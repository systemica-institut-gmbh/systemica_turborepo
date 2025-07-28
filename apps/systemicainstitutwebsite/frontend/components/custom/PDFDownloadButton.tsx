import Image from "next/image";

import pdfIcon from "@/public/images/icons/broken-photo.png";
import downloadIcon from "@/public/images/icons/download-blue.svg";
import { PDFDownloadButtonType } from "@interfaces/index";

const PdfDownloadButton = ({ icon = pdfIcon, pdfLocation, text }: PDFDownloadButtonType) => {
    return (
        <a
            href={pdfLocation}
            target="_blank"
            rel="noreferrer noopener"
            className="mb-8 flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#d6d8dc] p-4 text-lg"
        >
            <span className="flex flex-1 items-center justify-start gap-3">
                <Image src={icon} alt="pdf icon" height={40} />
                <span className="text-lg font-semibold leading-6 text-[#54595f]">{text}</span>
            </span>

            <span className="flex items-center justify-start gap-3">
                <Image src={downloadIcon} alt="download icon" />
                <span className="text-sm font-[500] leading-6 text-[#005859] md:text-lg">Download</span>
            </span>
        </a>
    );
};

export default PdfDownloadButton;
