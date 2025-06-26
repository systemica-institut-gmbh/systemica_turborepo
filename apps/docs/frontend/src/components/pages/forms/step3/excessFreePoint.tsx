import { FormContext } from "@context/forms.context";
import { useContext } from "react";
import { ExcessFreePointFormData } from "@app-types/forms";

const ExcessFreePoint = () => {
  const { state } = useContext(FormContext);
  const excessFreePoint = (state?.stepAll as ExcessFreePointFormData) || {};

  return (
    <>
      <div className="angaben">Beschreibung des Nachweises</div>
      <div className="invoinum">
        <div className="headerLeftText">{excessFreePoint?.details}</div>
      </div>
      <div className="invoinum !pt-12">
        gez. {excessFreePoint?.firstName} {excessFreePoint?.lastName}
      </div>
    </>
  );
};
export default ExcessFreePoint;
