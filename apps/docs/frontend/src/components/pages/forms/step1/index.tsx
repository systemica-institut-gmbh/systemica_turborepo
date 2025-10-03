import React, { useContext } from "react";
import { Grid, Typography } from "@mui/material";
import { useFormContext } from "react-hook-form";
import OptionCard from "@ui-mui/optionCard";
import TrainingCertificateIcon from "@components/icons/trainingCertificateIcon";
import IndividualCertificateIcon from "@components/icons/individualCertificateIcon";
import ContinuingEducationCertificateIcon from "@components/icons/continuingEducationCertificateIcon";
import IntermediateExamCertificateIcon from "@components/icons/intermediateExamCertificateIcon";
import ParticipationCertificateIcon from "@components/icons/participationCertificateIcon";
import ExpenseReimbursementIcon from "@components/icons/expenseReimbursementIcon";
import TravelExpenseIcon from "@components/icons/travelExpenseIcon";
import CancellationFeeInvoiceIcon from "@components/icons/cancellationFeeInvoiceIcon";
import { FormContext } from "@context/forms.context";
import { FormStep, ControlledValues, IndividualParticipation } from "@app-types/forms";

interface Step1Props {
    setActiveStep: React.Dispatch<React.SetStateAction<number>>;
}

const Step1: React.FC<Step1Props> = ({ setActiveStep }) => {
    const { state, dispatch } = useContext(FormContext);
    const { reset } = useFormContext();

    const handleStepChange = (step: FormStep): void => {
        setActiveStep((prevActiveStep: number) => prevActiveStep + 1);
        if (state?.step1 !== step) {
            reset();
            dispatch({
                type: "CONTROLLED_VALUES",
                payload: {
                    controlledValues: {
                        startDate: null,
                        endDate: null,
                        salutation: null,
                        emailAddress: null,
                        specialistPsychotherapist: null,
                        birthDate: null,
                        address: null,
                        type: null,
                        cancellationTreatmentDate: null,
                        iban: null,
                        iAgree: false,
                        start: null,
                        end: null,
                        reimbursementType: null,
                        travelType: null,
                        trainingCompleted: false,
                        gotCredit: false,
                        submissionDate: null,
                        increasedMealAllowance: false,
                        procedure: null,
                        additionalQualificationOption: {
                            emdr: false,
                            childAndAdolescentPsychotherapy: false,
                            groupPsychotherapy: false,
                            pmrAutogenicTrainingAndHypnosis: false,
                        },
                    } as ControlledValues,
                },
            });
            dispatch({
                type: "UPLOADED_ATTACHMENTS",
                payload: {
                    uploadedAttachments: [],
                },
            });
            dispatch({
                type: "INDIVIDUAL_PARTICIPATION",
                payload: {
                    individualParticipation: [
                        {
                            eventTitle: "",
                            startDate: null,
                            endDate: null,
                            teachingUnits: "",
                            type: null,
                            points: "",
                            videoId: "",
                            acknowledgeNumber: "",
                            supervisor: "",
                        },
                    ] as IndividualParticipation[],
                },
            });
            dispatch({
                type: "STEP1",
                payload: { step1: step },
            });
        }
        if (state?.step1 === 6) {
            reset();
            dispatch({
                type: "CONTROLLED_VALUES",
                payload: {
                    controlledValues: {
                        startDate: null,
                        endDate: null,
                        salutation: null,
                        emailAddress: null,
                        specialistPsychotherapist: null,
                        birthDate: null,
                        address: null,
                        type: null,
                        cancellationTreatmentDate: null,
                        iban: null,
                        iAgree: false,
                        start: null,
                        end: null,
                        reimbursementType: null,
                        travelType: null,
                        trainingCompleted: false,
                        gotCredit: false,
                        submissionDate: null,
                        increasedMealAllowance: false,
                        procedure: null,
                        additionalQualificationOption: {
                            emdr: false,
                            childAndAdolescentPsychotherapy: false,
                            groupPsychotherapy: false,
                            pmrAutogenicTrainingAndHypnosis: false,
                        },
                    } as ControlledValues,
                },
            });
            dispatch({
                type: "UPLOADED_ATTACHMENTS",
                payload: {
                    uploadedAttachments: [],
                },
            });
            dispatch({
                type: "INDIVIDUAL_PARTICIPATION",
                payload: {
                    individualParticipation: [
                        {
                            eventTitle: "",
                            startDate: null,
                            endDate: null,
                            teachingUnits: "",
                            type: null,
                            points: "",
                            videoId: "",
                            acknowledgeNumber: "",
                            supervisor: "",
                        },
                    ] as IndividualParticipation[],
                },
            });
            dispatch({
                type: "STEP1",
                payload: { step1: step },
            });
        }
    };

    return (
        <>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1 }}>
                    <Typography
                        sx={{
                            mt: 5,
                            ml: 0,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Hinweis
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                    <Typography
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
                        Bitte wähle aus, ob du eine standardisierte Ausbildungsbescheinigung erhalten oder eine
                        individuelle Formularanfrage stellen möchtest.
                        <br />
                        Im weiteren Verlauf kannst du weitere Angaben und eigene Textvorschläge machen.
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 2 }}>
                    <Typography
                        sx={{
                            mt: 5,
                            mb: 0,
                            ml: 0,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Optionen
                    </Typography>
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Ausbildungsbescheinigung - Training Certificate */}
                    <OptionCard
                        title="Ausbildungsbescheinigung"
                        icon={<TrainingCertificateIcon />}
                        onClick={() => handleStepChange(1)}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Individuelle Bescheinigung - Individual Certificate */}
                    <OptionCard
                        title="Individuelle Bescheinigung"
                        icon={<IndividualCertificateIcon />}
                        onClick={() => handleStepChange(2)}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Weiterbildungsbescheinigung - Continuing Education Certificate */}
                    <OptionCard
                        title="Weiterbildungsbescheinigung"
                        icon={<ContinuingEducationCertificateIcon />}
                        onClick={() => handleStepChange(3)}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Zwischenprüfungsurkunde - Intermediate Exam Certificate */}
                    <OptionCard
                        title="Zwischenprüfungsurkunde"
                        icon={<IntermediateExamCertificateIcon />}
                        onClick={() => handleStepChange(4)}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Ausfallhonorarrechnung - Cancellation Fee Invoice */}
                    <OptionCard
                        title="Ausfallhonorarrechnung"
                        icon={<CancellationFeeInvoiceIcon />}
                        onClick={() => handleStepChange(6)}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Auslagenerstattungsbeleg - Expense Reimbursement Document */}
                    <OptionCard
                        title="Auslagenerstattungsbeleg"
                        icon={<ExpenseReimbursementIcon />}
                        onClick={() => handleStepChange(7)}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Individuelle Teilnahmebescheinigung - Individual Participation Certificate */}
                    <OptionCard
                        title="Individuelle Teilnahmebescheinigung"
                        icon={<ParticipationCertificateIcon />}
                        onClick={() => handleStepChange(5)}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Reisekostenabrechnung - Travel Expense Report */}
                    <OptionCard
                        title="Reisekostenabrechnung"
                        icon={<TravelExpenseIcon />}
                        onClick={() => handleStepChange(8)}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Abschlussbescheinigung - Final Certificate */}
                    <OptionCard
                        title="Abschlussbescheinigung"
                        icon={<ParticipationCertificateIcon />}
                        onClick={() => handleStepChange(9)}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Ambulanzeinführung - Ambulance Introduction */}
                    <OptionCard
                        title="Ambulanzeinführung"
                        icon={<ParticipationCertificateIcon />}
                        onClick={() => handleStepChange(10)}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Prüfungsfällebescheinigung - Exam Cases Certificate */}
                    <OptionCard
                        title="Prüfungsfällebescheinigung"
                        icon={<TrainingCertificateIcon />}
                        onClick={() => handleStepChange(11)}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Selbsterklärung für fehlende Dokumentation - Self Declaration */}
                    <OptionCard
                        title="Selbsterklärung für fehlende Dokumentation"
                        icon={<TrainingCertificateIcon />}
                        onClick={() => handleStepChange(12)}
                    />
                </Grid>
            </Grid>

            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Zusatzqualifizierung - Additional Qualification */}
                    <OptionCard
                        title="Zusatzqualifizierung"
                        icon={<TrainingCertificateIcon />}
                        onClick={() => handleStepChange(13)}
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
                    {/* Überschuss Freie Spitze - Surplus Free Peak */}
                    <OptionCard
                        title="Überschuss Freie Spitze"
                        icon={<TrainingCertificateIcon />}
                        onClick={() => handleStepChange(14)}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default Step1;
