import { Metadata } from "next";
import React from "react";
import QuestionnairePageWrapper from "./questionnairePageWrapper";

export const metadata: Metadata = {
    title: "Psyomat",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
};

const HexacoQuestions1to50 = () => {
    return (
        <QuestionnairePageWrapper
            title="Persönlichkeitstest (gemäß HEXACO-Modell)"
            description="Die folgenden Items beeinhalten konsentierte Aussagen von erfahrenen Verteter:innen der psychotherapeutischen Verfahren. Sie sollen Ihrer Orientierung für die Wahl des für Sie passenden Psychotherapieverfahrens dienen. Sie erheben nicht den Anspruch das jeweilige Verfahren in seiner Komplexität vollumfänglich zu erfassen und zu beschreiben. Bitte beurteilen Sie für jedes Item einzeln, inwiefern Sie ihm zustimmen oder nicht zustimmen würden."
            percentage={60}
            questionTag="h1_50group"
            sectionName="hexaco"
            questionsKey="personallyCheckQuestions"
            initialValuesKey="personallyCheckInitialValues"
            initialScoresKey="personallyCheckInitialScores"
            dataPrefix="HEXACO"
        />
    );
};

export default HexacoQuestions1to50;
