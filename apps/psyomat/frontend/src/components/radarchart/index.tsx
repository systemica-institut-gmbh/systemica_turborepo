import React from "react";
import { Radar } from "react-chartjs-2";
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from "chart.js";

// Register the required components from Chart.js
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

// Define the chart options
const options = {
    plugins: {
        legend: {
            display: false,
        },
        tooltip: {
            enabled: false,
        },
        datalabels: {
            formatter: () => {
                return ``;
            },
        },
    },
    scales: {
        r: {
            angleLines: {
                display: false,
            },
            grid: {
                display: true, // Set to false to remove spider lines
                color: "#999999",
            },
            ticks: {
                display: false,
                beginAtZero: true,
                stepSize: 1,
            },
            pointLabels: {
                display: true,
                color: "#282828",
                font: {
                    size: 10,
                    weight: 600,
                    family: "'Assistant', sans-serif",
                },
                // backdropColor: "#fff", // Optional backdrop color for labels
            },
            suggestedMin: 0,
            suggestedMax: 5,
        },
    },
    elements: {
        line: { borderWidth: 1 },
    },
};

// Functional component to render the Radar chart
const RadarChart = ({
    color,
    backgroundColor,
    labels,
    data,
}: {
    color: string;
    backgroundColor: string;
    labels: string[][] | string[];
    data: number[];
}) => {
    return (
        <div className="w-[280px]">
            <Radar
                data={{
                    labels: labels as string[],
                    datasets: [
                        {
                            backgroundColor: backgroundColor,
                            borderColor: color,
                            pointBackgroundColor: color,
                            pointBorderColor: "#fff",
                            data: data,
                            // pointRadius: 0, // Uncomment to hide the points on the radar chart
                        },
                    ],
                }}
                options={options}
            />
        </div>
    );
};

export default RadarChart;
