import { FormContext } from "@context/forms.context";
import { useContext } from "react";

const OutPatientIntro = () => {
  const { state } = useContext(FormContext);

  return (
    <>
      <div className="invoinum spbot">
        geb. am {state?.stepAll?.birthDate as string} in {state?.stepAll?.birthPlace}
      </div>
      <div className="invoinum spbot">hat an der Ausbildungs- und Ambulanzeinführung/-begleitung am Systemica Institut im Umfang von 30 UE teilgenommen.</div>
    </>
  );
};
export default OutPatientIntro;
