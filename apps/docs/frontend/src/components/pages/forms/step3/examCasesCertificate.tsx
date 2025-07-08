import { FormContext } from "@context/forms.context";
import { useContext } from "react";

const ExamCasesCertificate = () => {
  const { state } = useContext(FormContext);

  return (
    <>
      <div className="invoinum spbot">
        geb. am {state?.stepAll?.birthDate as string} in {state?.stepAll?.birthPlace}
      </div>
      <div className="invoinum spbot">
        hat am {state?.stepAll?.submissionDate} zwei große Prüfungsfälle und vier kleine Prüfungsfälle bei unserem Ausbildungsinstitut nach § 6 des Psychotherapeutengesetzes (PsychThG; 1998, alte Fassung) eingereicht.
      </div>
      <div className="invoinum spbot" style={{ color: "#005859", fontWeight: 500 }}>
        Die Ausbildungsstätte hat die Prüfungsfälle angenommen.
      </div>
    </>
  );
};
export default ExamCasesCertificate;
