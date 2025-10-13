import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { formScoreData } from "../../utils/scoreFunctions";
import Image from "next/image";

ChartJS.register(ArcElement, Legend, ChartDataLabels);

const TofChart = () => {
    const { systemicTherapyData, behavioralTherapyData, psychodynamicTherapyData, cubeAnswer } = formScoreData();

    const total =
        systemicTherapyData.reduce((sum, value) => sum + value, 0) +
        behavioralTherapyData.reduce((sum, value) => sum + value, 0) +
        psychodynamicTherapyData.reduce((sum, value) => sum + value, 0);

    const systemicTherapyPercentage = Math.round(
        (systemicTherapyData.reduce((sum, value) => sum + value, 0) * 100) / total
    );

    const behavioralTherapyPercentage = Math.round(
        (behavioralTherapyData.reduce((sum, value) => sum + value, 0) * 100) / total
    );

    const psychodynamicTherapyPercentage = Math.round(
        (psychodynamicTherapyData.reduce((sum, value) => sum + value, 0) * 100) / total
    );

    // Debug logging
    console.log("=== TofChart Component Debug ===");
    console.log("systemicTherapyData:", systemicTherapyData);
    console.log("behavioralTherapyData:", behavioralTherapyData);
    console.log("psychodynamicTherapyData:", psychodynamicTherapyData);
    console.log("total:", total);
    console.log("systemicTherapyPercentage:", systemicTherapyPercentage);
    console.log("behavioralTherapyPercentage:", behavioralTherapyPercentage);
    console.log("psychodynamicTherapyPercentage:", psychodynamicTherapyPercentage);
    console.log("=== End TofChart Component Debug ===");

    const data = {
        labels: ["Systemische Therapie", "Verhaltenstherapie", "Psychodynamische Therapie"],
        datasets: [
            {
                data: [systemicTherapyPercentage, behavioralTherapyPercentage, psychodynamicTherapyPercentage],
                backgroundColor: ["#4085F4", "#FF5964", "#34A850"],
                borderColor: ["rgba(255, 255, 255, 1)"],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                enabled: false,
            },
            datalabels: {
                formatter: (value: number) => {
                    return `${value}%`;
                },
                color: "white",
                font: {
                    size: 12,
                    weight: 500,
                },
            },
        },
        cutout: "65%",
        responsive: true,
        maintainAspectRatio: false,
    };

    return (
        <>
            <p className="w-[90vw] text-base font-normal text-[#646464] md:w-auto">
                Vielen Dank für Ihre Teilnahme. Anbei erhalten Sie die Ergebnisübersicht. Sie können sich die zentralen
                Ergebnisse auch als PDF-Datei herunterladen. Wir hoffe, dass wir Ihnen weiterhelfen konnten und würden
                uns freuen, wenn Sie uns weiterempfehlen würden.
            </p>
            <div className="mt-[40px] grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="xs:col-span-1 bg-[#F8F9FA] p-[24px_21px_24px_24px] sm:col-span-2">
                    <div className="flex w-full flex-col lg:flex-row">
                        <div className="pt-[3vmin] sm:pt-0">
                            <h6 className="mb-[8px] break-words text-lg font-semibold text-[#282828]">
                                Therapieorientierungsfragebogen (TOF)
                            </h6>
                            <p className="text-base font-normal text-[#646464]">
                                Anbei finden Sie Ihre globalen Zustimmungswerte zu den verschiedenen therapeutischen
                                Grundorientierungen in Prozent.
                            </p>
                        </div>
                        <div className="mt-4 flex w-full justify-center">
                            <div id="chart" className="relative h-[200px] w-[200px]">
                                <Doughnut data={data} options={options} />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-[8px]">
                            <div className="h-[18px] w-[18px] border-[#4085F4] bg-[#4085F4]"></div>
                            <p className="text-base font-normal text-[#282828]">Systemische Therapie</p>
                        </div>
                        <div className="flex items-center gap-[8px]">
                            <div className="h-[18px] w-[18px] border-[#FF5964] bg-[#FF5964]"></div>
                            <p className="text-base font-normal text-[#282828]">Verhaltenstherapie</p>
                        </div>
                        <div className="flex items-center gap-[8px]">
                            <div className="h-[18px] w-[18px] border-[#34A850] bg-[#34A850]"></div>
                            <p className="text-base font-normal text-[#282828]">Psychodynamische Therapie</p>
                        </div>
                    </div>
                </div>
                <div className="col-span-1 bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <h6 className="mb-[8px] text-lg font-semibold text-[#282828]">Würfelrotationstest (WOT)</h6>
                    <p className="mb-[32px] mt-[8px] font-normal text-[#646464] sm:text-base">
                        Sie haben {cubeAnswer}/18 Items richtig gelöst.
                    </p>
                    <Image src="/Assets/Images/box-img.png" width={144} height={158} alt="box" className="mx-auto" />
                </div>
            </div>
        </>
    );
};

export default TofChart;
