"use client";

import React from "react";
import Link from "next/link";
import { useStepContext } from "@context/stepContext";
import Advertisement from "@components/results/advertisement";
import HexacoModel from "@components/results/hexacoModel";
import Therapi from "@components/results/therapie";
import TofChart from "@components/results/tofChart";
import { DownloadSimpleIcon } from "@utils/svg";
import ProgressBarHeader from "@components/progressBar/header";

const Results = () => {
    const { pdfData } = useStepContext();

    const handlePrint = async () => {
        try {
            const finalPdf = pdfData.data;

            if (!finalPdf || !finalPdf.file) {
                console.log("PDF data not available. Please try submitting the form again.");
                return;
            }

            const link = document.createElement("a");
            link.href = "data:application/pdf;base64," + finalPdf.file;
            link.setAttribute("download", finalPdf.fileName || "assessment.pdf");
            document.body.appendChild(link);
            link.click();
            link.parentNode?.removeChild(link);
        } catch (error) {
            console.log("Error downloading PDF. Please try again.");
        }
    };

    return (
        <div>
            <ProgressBarHeader percentage={100} />

            <div className="m-auto max-w-[1140px] px-[10px] pb-[20px] sm:pb-[50px]">
                <div id="contentToPrint">
                    <div className="mx-[10px] !mt-[32px] sm:!mt-[64px] md:mx-auto">
                        <h2 className="font-Assistant pl-0 text-start text-[4vw] font-bold text-[#282828] md:!text-center md:text-lg">
                            Ergebnisübersicht
                        </h2>

                        <div className="m-auto !mt-[6px] w-full rounded-[8px] sm:!mt-[24px] md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                            <div className="border-b border-b-[#D9D9D9] p-[10px_0px] sm:p-[24px_24px_32px_24px]">
                                <TofChart />

                                <Therapi />

                                <HexacoModel />
                            </div>

                            <Advertisement />

                            <button onClick={handlePrint} className="w-full">
                                <div className="flex items-center justify-center gap-[4px] py-[24px] shadow-none hover:bg-[#FFF1DD] hover:text-[#282828] sm:px-[24px] sm:shadow-[0px_25px_50px_-12px_rgba(17,17,17,0.25)]">
                                    <DownloadSimpleIcon />
                                    <p>Diese Seite als PDF abspeichern</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Results;
