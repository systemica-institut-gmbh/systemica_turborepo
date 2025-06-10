import React, { useContext } from "react";
import { FormContext } from "@context/forms.context";

const TrainingCertificate: React.FC = () => {
  const { state } = useContext(FormContext);

  return (
    <>
      <div className='invoinum spbot'>
        gerne bestätigen wir Ihnen und gegenüber Dritten, dass Sie an unserer
        staatlich anerkannten Ausbildungsstätte nach §6 des
        Psychotherapeutengesetzes an der Approbationsausbildung zur
        Psychologischen Psychotherapeut:in teilnehmen.
      </div>
      <div className='invoinum spbot'>
        Die Ausbildung von {state?.stepAll?.firstName} {state?.stepAll?.lastName}{" "}
        begann vertraglich zum {state?.stepAll?.startDate} und endet
        voraussichtlich zum {state?.stepAll?.endDate}.
      </div>
      <div className='invoinum'>
        Die für die Ausbildung von Seiten der Ausbildungsteilnehmer:in fälligen
        Ausbildungsgebühren für Theorie, Selbsterfahrung und die Zwischenprüfung
        sowie deren Fälligkeit sind dem Ausbildungsvertrag zu entnehmen.
      </div>
    </>
  );
};

export default TrainingCertificate;
