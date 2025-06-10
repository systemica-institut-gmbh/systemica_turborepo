import React, { useContext } from "react";
import { FormContext } from "@context/forms.context";

const IntermediateExamCertificate: React.FC = () => {
    const { state } = useContext(FormContext);
    console.log('state', state);

    return (
        <>
            <div className='invoinum spbot'>
                geb. am {state?.stepAll?.birthDate} in {state?.stepAll?.birthPlace}
            </div>
            <div className='invoinum spbot'>
                hat mit Erfolg grundlegende Kenntnisse und Fähigkeiten in
                Systemischer Psychotherapie nachgewiesen.
            </div>
            <div className='invoinum spbot'>
                Im Sinne des § 4 der Ausbildungs- und Prüfungsverordnung für
                Psychologische Psychotherapeut:innen (PsychThAPrV) liegt die Eignung und
                Berechtigung vor, Behandlungen im Sinne der Psychotherapie-Richtlinie,
                in Verbindung mit der Psychotherapie-Vereinbarung, unter Supervision
                durchzuführen.
            </div>
        </>
    );
};

export default IntermediateExamCertificate; 