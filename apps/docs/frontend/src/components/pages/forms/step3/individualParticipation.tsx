import { FormContext } from "@context/forms.context";
import { useContext } from "react";

const IndividualParticipation = () => {
  const { state } = useContext(FormContext);
  const individualParticipation = state?.stepAll?.individualParticipation;

  return (
    <>
      <div className="invoinum spbot">
        {state?.stepAll?.title} {state?.stepAll?.firstName}{" "}
        {state?.stepAll?.lastName}, geboren am {state?.stepAll?.birthDate as string} in{" "}
        {state?.stepAll?.birthPlace}, hat an der/den folgenden Veranstaltungen
        teilgenommen:
      </div>
      {Array.isArray(individualParticipation) &&
        individualParticipation.map((item, index) => (
          <div
            key={`item_${index}`}
            className="invoinum spbot"
            style={{ paddingTop: "15px" }}
          >
            <p style={{ color: "#363F4A" }}>{item?.eventTitle}</p>
            <p>
              {item?.startDate}
              {item?.endDate && item?.endDate !== "Invalid Date"
                ? " - " + item?.endDate
                : ""}
            </p>
            <p>
              {item?.teachingUnits} UE {item?.type}{" "}
              {item?.points && `${item?.points} Punkte`}
            </p>
            {item?.videoId && <p>VID {item?.videoId} </p>}
            {item?.acknowledgeNumber && <p>AKNR {item?.acknowledgeNumber}</p>}
            <p>{item?.supervisor}</p>
          </div>
        ))}
    </>
  );
};

export default IndividualParticipation;
