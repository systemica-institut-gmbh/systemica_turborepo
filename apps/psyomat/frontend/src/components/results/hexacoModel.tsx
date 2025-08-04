import { formScoreData, radarGraphLabels } from "../../functions/scoreFunctions";
import RadarChart from "../radarchart";

const HexacoModel = () => {
    const {
        honestyHumility_data,
        emotionality_data,
        extraversions_data,
        agreeableness_data,
        conscientiousness_data,
        opennesstoExperience_data,
    } = formScoreData();

    const {
        Ehrlichkeit_Bescheidenheit,
        Emotionalität,
        Extraversion,
        Verträglichkeit,
        Gewissenhaftigkeit,
        Offenheit_für_Erfahrungen,
    } = radarGraphLabels();

    return (
        <>
            <div className="mt-6 grid grid-cols-1 gap-4">
                <div className="col-span-2 bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <p className="text-lg font-semibold text-[#282828]">Persönlichkeitstest (gemäß HEXACO-Modell)</p>
                </div>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <p className="text-lg font-normal text-[#282828]">Ehrlichkeit-Bescheidenheit</p>
                    <div className="flex items-center justify-center">
                        <RadarChart
                            color="#FFAA00"
                            backgroundColor="#FFAA004D"
                            labels={Ehrlichkeit_Bescheidenheit}
                            data={honestyHumility_data}
                        />
                    </div>
                </div>
                <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <p className="text-lg font-normal text-[#282828]">Emotionalität</p>
                    <div className="flex items-center justify-center">
                        <RadarChart
                            color="#00F5FB"
                            backgroundColor="#00F5FB4D"
                            labels={Emotionalität}
                            data={emotionality_data}
                        />
                    </div>
                </div>
                <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <p className="text-lg font-normal text-[#282828]">Extraversion</p>
                    <div className="flex items-center justify-center">
                        <RadarChart
                            color="#FF00E3"
                            backgroundColor="#FF00E34D"
                            labels={Extraversion}
                            data={extraversions_data}
                        />
                    </div>
                </div>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <p className="text-lg font-normal text-[#282828]">Verträglichkeit</p>
                    <div className="flex items-center justify-center">
                        <RadarChart
                            color="#9600FF"
                            backgroundColor="#9600FF4D"
                            labels={Verträglichkeit}
                            data={agreeableness_data}
                        />
                    </div>
                </div>
                <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <p className="text-lg font-normal text-[#282828]">Gewissenhaftigkeit</p>
                    <div className="flex items-center justify-center">
                        <RadarChart
                            color="#41FB00"
                            backgroundColor="#41FB004D"
                            labels={Gewissenhaftigkeit}
                            data={conscientiousness_data}
                        />
                    </div>
                </div>
                <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
                    <p className="text-lg font-normal text-[#282828]">Offenheit für Erfahrrungen</p>
                    <div className="flex items-center justify-center">
                        <RadarChart
                            color="#FF0F00"
                            backgroundColor="#FF0F004D"
                            labels={Offenheit_für_Erfahrungen}
                            data={opennesstoExperience_data}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};
export default HexacoModel;
