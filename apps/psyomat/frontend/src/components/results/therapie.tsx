import { formScoreData, radarGraphLabels } from "../../utils/scoreFunctions";
import RadarChart from "../radarchart";

const Therapi = () => {
    const { systemicTherapyData, behavioralTherapyData, psychodynamicTherapyData } = formScoreData();

    const { systemicTherapy, behavioralTherapy, psychodynamicTherapy } = radarGraphLabels();

    return (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                <p className="text-lg font-normal text-[#282828]">Systemische Therapie</p>
                <div className="flex items-center justify-center">
                    <RadarChart
                        color="#4085F4"
                        backgroundColor="#4085F44D"
                        labels={systemicTherapy}
                        data={systemicTherapyData}
                    />
                </div>
            </div>
            <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                <p className="text-lg font-normal text-[#282828]">Verhaltenstherapie</p>
                <div className="flex items-center justify-center">
                    <RadarChart
                        color="#FF5964"
                        backgroundColor="#FF59644D"
                        labels={behavioralTherapy}
                        data={behavioralTherapyData}
                    />
                </div>
            </div>
            <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                <p className="text-lg font-normal text-[#282828]">Psychodynamische Therapie</p>
                <div className="flex items-center justify-center">
                    <RadarChart
                        color="#34A850"
                        backgroundColor="#34A8504D"
                        labels={psychodynamicTherapy}
                        data={psychodynamicTherapyData}
                    />
                </div>
            </div>
        </div>
    );
};
export default Therapi;
