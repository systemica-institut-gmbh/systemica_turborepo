import { Metadata } from "next";
import React from "react";
import QuestionnairePageWrapper from "./questionnairePageWrapper";

export const metadata: Metadata = {
    title: "Psyomat",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
};

const HexacoQuestions151to200 = () => {
    return (
        <QuestionnairePageWrapper
            title="Persönlichkeitstest (gemäß HEXACO-Modell)"
            description="Die folgenden Items beeinhalten konsentierte Aussagen von erfahrenen Verteter:innen der psychotherapeutischen Verfahren. Sie sollen Ihrer Orientierung für die Wahl des für Sie passenden Psychotherapieverfahrens dienen. Sie erheben nicht den Anspruch das jeweilige Verfahren in seiner Komplexität vollumfänglich zu erfassen und zu beschreiben. Bitte beurteilen Sie für jedes Item einzeln, inwiefern Sie ihm zustimmen oder nicht zustimmen würden."
            percentage={75}
            questionTag="h151_200group"
            sectionName="hexaco"
            questionsKey="personallyCheckTest3Questions"
            initialValuesKey="personallyCheckTest3InitialValues"
            initialScoresKey="personallyCheckTest3InitialScores"
            dataPrefix="HEXACO"
            onDataTransform={(formValues) => {
                return Object.fromEntries(
                    Object.entries(formValues).map(([key, value]) => {
                        const splitData = key.split("h151_200group");
                        return [`HEXACO ${parseInt(splitData[1]) + 150}`, value as string];
                    })
                );
            }}
        />
    );
};

export default HexacoQuestions151to200;
