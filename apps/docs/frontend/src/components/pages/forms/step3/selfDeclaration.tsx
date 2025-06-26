import { FormContext } from "@context/forms.context";
import { useContext } from "react";
import { SelfDeclarationFormData } from "@app-types/forms";

const SelfDeclaration = () => {
  const { state } = useContext(FormContext);
  const selfDeclaration = (state?.stepAll as SelfDeclarationFormData) || {};

  return (
    <>
      <div className="invoinum spbot">
        Hiermit erkläre ich, {selfDeclaration?.firstName} {selfDeclaration?.lastName}, dass ich mir bewusst bin, dass bei der Patient:in mit der Chiffre{" "}
        {selfDeclaration?.cipher} die folgende, normalerweise notwendige Dokumentation: {selfDeclaration?.missingDocument} nicht von mir erbracht wurde.
      </div>
      <div className="invoinum spbot">Eine nachträgliche Dokumentation/ Ergänzung ist nicht mehr möglich aufgrund von:</div>
      <div
        className="invoinum dangerHtml"
        dangerouslySetInnerHTML={{
          __html: selfDeclaration?.justification || '',
        }}
      />
      <div className="invoinum !pt-12">
        gez. {selfDeclaration?.firstName} {selfDeclaration?.lastName}
      </div>
    </>
  );
};
export default SelfDeclaration;
