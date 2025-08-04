import {
  formScoreData,
  radarGraphLabels,
} from "../../functions/scoreFunctions";
import RadarChart from "../radarchart";

const Therapi = () => {
  const {
    systemischetherapie_data,
    verhaltenstherapie_data,
    psychodynamischetherapie_data,
  } = formScoreData();

  const {
    Systemische_Therapie,
    Verhaltenstherapie,
    Psychodynamische_Therapie,
  } = radarGraphLabels();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
      <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
        <p className="text-[#282828] text-lg font-normal ">
          Systemische Therapie
        </p>
        <div className="flex items-center justify-center">
          <RadarChart
            color="#4085F4"
            backgroundColor="#4085F44D"
            labels={Systemische_Therapie}
            data={systemischetherapie_data}
          />
        </div>
      </div>
      <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
        <p className="text-[#282828] text-lg font-normal ">
          Verhaltenstherapie
        </p>
        <div className="flex items-center justify-center">
          <RadarChart
            color="#FF5964"
            backgroundColor="#FF59644D"
            labels={Verhaltenstherapie}
            data={verhaltenstherapie_data}
          />
        </div>
      </div>
      <div className="bg-[#F8F9FA] p-[24px_21px_24px_24px]">
        <p className="text-[#282828] text-lg font-normal ">
          Psychodynamische Therapie
        </p>
        <div className="flex items-center justify-center">
          <RadarChart
            color="#34A850"
            backgroundColor="#34A8504D"
            labels={Psychodynamische_Therapie}
            data={psychodynamischetherapie_data}
          />
        </div>
      </div>
    </div>
  );
};
export default Therapi;
