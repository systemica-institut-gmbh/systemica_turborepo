import { useContext, useEffect } from "react";
import { Grid, Typography } from "@mui/material";
import { FormContext } from "@context/forms.context";
import PersonalInfo from "./personalInfo";
import TrainingCertificate from "./trainingCertificate";
import IndividualCertificate from "./individualCertificate";
import ContinuingEducationCertificate from "./continuingEducationCertificate";
import IntermediateExamCertificate from "./intermediateExamCertificate";
import IndividualParticipation from "./individualParticipation";
import CancellationFeeInvoice from "./cancellationFeeInvoice";
import ExpenseReimbursement from "./expenseReimbursement";
import TravelExpenseReport from "./travelExpense";
import CompletionCertificate from "./completionCertificate";
import OutPatientIntro from "./outPatientIntro";
import ExamCasesCertificate from "./examCasesCertificate";
import SelfDeclaration from "./selfDeclaration";
import AdditionalQualification from "./additionalQualification";
import ExcessFreePoint from "./excessFreePoint";

const Step2 = () => {
    const { state, dispatch } = useContext(FormContext);

    // If step1 is undefined when Step2 is rendered, set a default value
    useEffect(() => {
        if (state?.step1 === undefined) {
            dispatch({
                type: "STEP1",
                payload: { step1: 1 },
            });
        }
    }, [state?.step1, dispatch]);

    return (
        <>
            {state?.step1 !== 6 && <PersonalInfo />}

            {state?.step1 !== 6 && state?.step1 !== 7 && state?.step1 !== 9 && state?.step1 !== 14 && (
                <Grid container>
                    <Grid size={12}>
                        <Typography
                            className="pedding-0"
                            sx={{
                                pl: 1,
                                pr: 1,
                                mt: 4,
                                fontWeight: 700,
                                fontSize: 20,
                                lineHeight: 1.6,
                                color: "#363F4A",
                                fontFamily: "Metropolis",
                                fontStyle: "normal",
                            }}
                        >
                            Formularspezifische Angaben
                        </Typography>
                    </Grid>

                    {state?.step1 === 5 && (
                        <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                            <Typography
                                className="pedding-0"
                                sx={{
                                    pl: 1,
                                    pr: 1,
                                    mt: 2,
                                    fontWeight: 400,
                                    fontSize: 18,
                                    color: "#6F7680",
                                    fontFamily: "Inter",
                                    fontStyle: "normal",
                                    lineHeight: 1.6,
                                }}
                            >
                                Die Akkreditierungsnummer (AKNR), Veranstalter-ID (VID) und Punkte sind nur auszufüllen,
                                sofern diese relevant sind. Sollte es sich um eine eintägige Veranstaltung gehandelt
                                haben, können Sie das Enddatum freilassen. Die Veranstaltung muss von Systemica
                                organisiert worden sein, Veranstaltungen von Dritten können nicht bescheinigt werden.
                            </Typography>
                        </Grid>
                    )}
                </Grid>
            )}

            {state?.step1 === 1 && <TrainingCertificate />}

            {state?.step1 === 2 && <IndividualCertificate />}

            {state?.step1 === 3 && <ContinuingEducationCertificate />}

            {state?.step1 === 4 && <IntermediateExamCertificate />}

            {state?.step1 === 5 && <IndividualParticipation />}

            {state?.step1 === 6 && <CancellationFeeInvoice />}

            {state?.step1 === 7 && <ExpenseReimbursement />}

            {state?.step1 === 8 && <TravelExpenseReport />}

            {state?.step1 === 9 && <CompletionCertificate />}

            {state?.step1 === 10 && <OutPatientIntro />}

            {state?.step1 === 11 && <ExamCasesCertificate />}

            {state?.step1 === 12 && <SelfDeclaration />}

            {state?.step1 === 13 && <AdditionalQualification />}

            {state?.step1 === 14 && <ExcessFreePoint />}
        </>
    );
};

export default Step2;
