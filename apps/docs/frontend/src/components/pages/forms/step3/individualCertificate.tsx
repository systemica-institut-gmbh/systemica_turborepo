import { FormContext } from "@context/forms.context";
import { useContext } from "react";

const IndividualCertificate = () => {
  const { state } = useContext(FormContext);

  return (
    <>
      <div
        className='invoinum dangerHtml'
        dangerouslySetInnerHTML={{
          __html: state?.stepAll?.customText || "",
        }}
      />
    </>
  );
};
export default IndividualCertificate;
