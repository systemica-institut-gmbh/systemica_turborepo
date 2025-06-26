import React, { useContext } from "react";
import { FormContext } from "@context/forms.context";
import "../../../../styles/pdfpreview.css";
import Footer from "./footer";
import Header from "./header";
import IntermediateExamCertificate from "./intermediateExamCertificate";
import TrainingCertificate from "./trainingCertificate";
import Image from "next/image";
import IndividualCertificate from "./individualCertificate";
import ContinuingEducationCertificate from "./continuingEducationCertificate";
import CancellationFeeInvoice from "./cancellationFeeInvoice";
import IndividualParticipation from "./individualParticipation";
import CompletionCertificate from "./completionCertificate";
import OutPatientIntro from "./outPatientIntro";
import ExamCasesCertificate from "./examCasesCertificate";
import SelfDeclaration from "./selfDeclaration";
import ExcessFreePoint from "./excessFreePoint";
import ExpenseReimbursement from "./expenseReimbursement";
import TravelExpense from "./travelExpense";
import AdditionalQualification from "./additionalQualification";

const Step3: React.FC = () => {
    const { state } = useContext(FormContext);

    const date = new Date();
    const todaysDate =
        (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) +
        "." +
        (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) +
        "." +
        date.getFullYear();

    return (
        <>
            {state?.stepAll?.step1 !== 13 && (
                <div className="pagewrap">
                    <div className="pagecont">
                        <div className="pagehe">
                            {state?.stepAll?.step1 !== 6 && state?.stepAll?.step1 !== 7 && state?.stepAll?.step1 !== 8 && (
                                <div className="content !pb-5">
                                    <Header todaysDate={state?.stepAll?.step1 !== 11 ? todaysDate : ""} />
                                    <div className="tworowpa">
                                        <div className="somtopas">
                                            <div className="objecpa">
                                                <div className="rechnung rechnunggre">
                                                    {state?.stepAll?.step1 === 1 && "Bestätigung der Teilnahme an der Approbationsausbildung"}
                                                    {state?.stepAll?.step1 === 2 && state?.stepAll?.subject}
                                                    {state?.stepAll?.step1 === 3 && "Bestätigung der fachpsychotherapeutischen Weiterbildung"}
                                                    {state?.stepAll?.step1 === 4 && "Zwischenprüfungsurkunde"}
                                                    {state?.stepAll?.step1 === 5 && "Teilnahmebescheinigung"}
                                                    {state?.stepAll?.step1 === 9 && "Bescheinigung über die Teilnahme an Ausbildungsveranstaltungen"}
                                                    {state?.stepAll?.step1 === 10 &&
                                                        "Bescheinigung zur Ausbildungs- und Ambulanzeinführung/-begleitung (vgl. Anlage 1 zu Para. 3 Abs. 1 mit Inhaltspunkten und Auszügen zu A10/A11, B2)"}
                                                    {state?.stepAll?.step1 === 11 && "Bescheinigung über die Annahme der Prüfungsfälle"}
                                                    {state?.stepAll?.step1 === 12 && "Selbsterklärung für fehlende Dokumentation"}
                                                    {state?.stepAll?.step1 === 14 && "Überschuss Freie Spitze"}
                                                </div>
                                                <div className="smtximp">
                                                    {state?.stepAll?.step1 !== 5 && state?.stepAll?.step1 !== 9 && state?.stepAll?.step1 !== 12 && state?.stepAll?.step1 !== 14 && (
                                                        <div className="invoinum spbot">
                                                            {state?.stepAll?.address} {state?.stepAll?.salutation} {state?.stepAll?.title} {state?.stepAll?.firstName} {state?.stepAll?.lastName},
                                                        </div>
                                                    )}

                                                    {state?.stepAll?.step1 === 1 && <TrainingCertificate />}
                                                    {state?.stepAll?.step1 === 2 && <IndividualCertificate />}
                                                    {state?.stepAll?.step1 === 3 && <ContinuingEducationCertificate />}
                                                    {state?.stepAll?.step1 === 4 && <IntermediateExamCertificate />}
                                                    {state?.stepAll?.step1 === 5 && <IndividualParticipation />}
                                                    {state?.stepAll?.step1 === 9 && <CompletionCertificate />}
                                                    {state?.stepAll?.step1 === 10 && <OutPatientIntro />}
                                                    {state?.stepAll?.step1 === 11 && <ExamCasesCertificate />}
                                                    {state?.stepAll?.step1 === 12 && <SelfDeclaration />}
                                                    {state?.stepAll?.step1 === 14 && <ExcessFreePoint />}
                                                </div>
                                                <div>
                                                    {state?.stepAll?.step1 !== 9 && state?.stepAll?.step1 !== 11 && state?.stepAll?.step1 !== 12 && state?.stepAll?.step1 !== 14 && (
                                                        <>
                                                            {state?.stepAll?.step1 !== 5 && <div className="invoinum spbot">Freundliche Grüße</div>}
                                                            {state?.stepAll?.step1 !== 9 && state?.stepAll?.step1 !== 11 && <div className="invoinum">gez. Dominik Rotter, M. Sc.</div>}
                                                            <div className="invoinum specgrtxma" style={{ paddingTop: "2px" }}>
                                                                Fachgebiet Aus-, Fort- und Weiterbildung
                                                            </div>
                                                        </>
                                                    )}
                                                    {(state?.stepAll?.step1 === 9 || state?.stepAll?.step1 === 11) && (
                                                        <>
                                                            <Image src="/sign_stamp.png" alt="signature" width="265" height="90" style={{ width: 265, height: 90, marginLeft: "-8px" }} />
                                                            <div className="invoinum">Ulm, den {todaysDate}</div>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {state?.stepAll?.step1 === 6 && <CancellationFeeInvoice todaysDate={todaysDate} />}

                            {state?.stepAll?.step1 === 7 && <ExpenseReimbursement todaysDate={todaysDate} />}

                            {state?.stepAll?.step1 === 8 && <TravelExpense todaysDate={todaysDate} />}
                        </div>
                        {state?.stepAll?.step1 !== 6 && state?.stepAll?.step1 !== 12 && state?.stepAll?.step1 !== 14 && <Footer />}
                    </div>
                </div >
            )}
            {state?.stepAll?.step1 === 13 && <AdditionalQualification todaysDate={todaysDate} />}
        </>
    );
};

export default Step3;
