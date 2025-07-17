import { FormContext } from "@context/forms.context";
import { useContext } from "react";

const ContinuingEducationCertificate = () => {
  const { state } = useContext(FormContext);
  return (
    <>
      <div className='invoinum spbot'>
        gerne bestätigen wir Ihnen und gegenüber Dritten, dass Sie an unserer
        Weiterbildungsstätte die Weiterbildung zur Fachpsychotherapeut:in für{" "}
        {state?.stepAll?.specialistPsychotherapist} absolvieren.
      </div>
      <div className='invoinum spbot'>
        Die Weiterbildung von {state?.stepAll?.firstName}{" "}
        {state?.stepAll?.lastName} begann zum {state?.stepAll?.startDate} und
        endet voraussichtlich zum {state?.stepAll?.endDate}.
      </div>
    </>
  );
};
export default ContinuingEducationCertificate;
