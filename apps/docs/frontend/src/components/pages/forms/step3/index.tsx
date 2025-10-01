import React, { useContext } from "react";
import Image from "next/image";
import { FormContext } from "@context/forms.context";
import "../../../../styles/pdfpreview.css";
import Footer from "./footer";
import Header from "./header";
import IntermediateExamCertificate from "./intermediateExamCertificate";
import TrainingCertificate from "./trainingCertificate";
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
import CancellationFeeInvoiceRotter from "./cancellationFeeInvoiceRotter";

const Step3: React.FC = () => {
    const { state } = useContext(FormContext);

    const date = new Date();
    const todaysDate =
        (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) +
        "." +
        (date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1) +
        "." +
        date.getFullYear();

    const formData = state?.stepAll;

    return (
        <>
            {formData?.step1 !== 13 && (
                <div className="pagewrap">
                    <div className="pagecont">
                        <div className="pagehe">
                            {formData?.step1 !== 6 && formData?.step1 !== 7 && formData?.step1 !== 8 && (
                                <div className="content !pb-5">
                                    <Header todaysDate={formData?.step1 !== 11 ? todaysDate : ""} />
                                    <div className="tworowpa">
                                        <div className="somtopas">
                                            <div className="objecpa">
                                                <div className="rechnung rechnunggre">
                                                    {formData?.step1 === 1 &&
                                                        "Bestätigung der Teilnahme an der Approbationsausbildung"}
                                                    {formData?.step1 === 2 && formData?.subject}
                                                    {formData?.step1 === 3 &&
                                                        "Bestätigung der fachpsychotherapeutischen Weiterbildung"}
                                                    {formData?.step1 === 4 && "Zwischenprüfungsurkunde"}
                                                    {formData?.step1 === 5 && "Teilnahmebescheinigung"}
                                                    {formData?.step1 === 9 &&
                                                        "Bescheinigung über die Teilnahme an Ausbildungsveranstaltungen"}
                                                    {formData?.step1 === 10 &&
                                                        "Bescheinigung zur Ausbildungs- und Ambulanzeinführung/-begleitung (vgl. Anlage 1 zu Para. 3 Abs. 1 mit Inhaltspunkten und Auszügen zu A10/A11, B2)"}
                                                    {formData?.step1 === 11 &&
                                                        "Bescheinigung über die Annahme der Prüfungsfälle"}
                                                    {formData?.step1 === 12 &&
                                                        "Selbsterklärung für fehlende Dokumentation"}
                                                    {formData?.step1 === 14 && "Überschuss Freie Spitze"}
                                                </div>
                                                <div className="smtximp">
                                                    {formData?.step1 !== 5 &&
                                                        formData?.step1 !== 9 &&
                                                        formData?.step1 !== 12 &&
                                                        formData?.step1 !== 14 && (
                                                            <div className="invoinum spbot">
                                                                {formData?.address} {formData?.salutation}{" "}
                                                                {formData?.title} {formData?.firstName}{" "}
                                                                {formData?.lastName},
                                                            </div>
                                                        )}

                                                    {formData?.step1 === 1 && <TrainingCertificate />}
                                                    {formData?.step1 === 2 && <IndividualCertificate />}
                                                    {formData?.step1 === 3 && <ContinuingEducationCertificate />}
                                                    {formData?.step1 === 4 && <IntermediateExamCertificate />}
                                                    {formData?.step1 === 5 && <IndividualParticipation />}
                                                    {formData?.step1 === 9 && <CompletionCertificate />}
                                                    {formData?.step1 === 10 && <OutPatientIntro />}
                                                    {formData?.step1 === 11 && <ExamCasesCertificate />}
                                                    {formData?.step1 === 12 && <SelfDeclaration />}
                                                    {formData?.step1 === 14 && <ExcessFreePoint />}
                                                </div>
                                                <div>
                                                    {formData?.step1 !== 9 &&
                                                        formData?.step1 !== 11 &&
                                                        formData?.step1 !== 12 &&
                                                        formData?.step1 !== 14 && (
                                                            <>
                                                                {formData?.step1 !== 5 && (
                                                                    <div className="invoinum spbot">
                                                                        Freundliche Grüße
                                                                    </div>
                                                                )}
                                                                {formData?.step1 !== 9 && formData?.step1 !== 11 && (
                                                                    <div className="invoinum">
                                                                        gez. Dominik Rotter, M. Sc.
                                                                    </div>
                                                                )}
                                                                <div
                                                                    className="invoinum specgrtxma"
                                                                    style={{ paddingTop: "2px" }}
                                                                >
                                                                    Fachgebiet Aus-, Fort- und Weiterbildung
                                                                </div>
                                                            </>
                                                        )}
                                                    {(formData?.step1 === 9 || formData?.step1 === 11) && (
                                                        <>
                                                            <Image
                                                                src="/sign_stamp.png"
                                                                alt="signature"
                                                                width="265"
                                                                height="90"
                                                                style={{
                                                                    width: 265,
                                                                    height: 90,
                                                                    marginLeft: "-8px",
                                                                }}
                                                            />
                                                            <div className="invoinum">Ulm, den {todaysDate}</div>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {formData?.step1 === 6 && formData?.biller === "RotterKollegen" && (
                                <CancellationFeeInvoiceRotter todaysDate={todaysDate} />
                            )}

                            {formData?.step1 === 6 && formData?.biller !== "RotterKollegen" && (
                                <CancellationFeeInvoice todaysDate={todaysDate} />
                            )}

                            {formData?.step1 === 7 && <ExpenseReimbursement todaysDate={todaysDate} />}

                            {formData?.step1 === 8 && <TravelExpense todaysDate={todaysDate} />}
                        </div>
                        {formData?.step1 !== 6 && formData?.step1 !== 12 && formData?.step1 !== 14 && <Footer />}
                    </div>
                </div>
            )}
            {formData?.step1 === 13 && <AdditionalQualification todaysDate={todaysDate} />}
        </>
    );
};

export default Step3;
