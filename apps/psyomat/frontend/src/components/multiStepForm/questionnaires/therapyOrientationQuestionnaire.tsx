import React from "react";
import QuestionnairePageWrapper from "./questionnairePageWrapper";

const TherapyOrientationQuestionnaire = () => {
    return (
        <QuestionnairePageWrapper
            title="Therapieorientierungsfragebogen (TOF)"
            description="Die folgenden Items beeinhalten konsentierte Aussagen von erfahrenen Verteter:innen der psychotherapeutischen Verfahren. Sie sollen Ihrer Orientierung für die Wahl des für Sie passenden Psychotherapieverfahrens dienen. Sie erheben nicht den Anspruch das jeweilige Verfahren in seiner Komplexität vollumfänglich zu erfassen und zu beschreiben. Bitte beurteilen Sie für jedes Item einzeln, inwiefern Sie ihm zustimmen oder nicht zustimmen würden."
            percentage={50}
            questionTag="tofgroup"
            sectionName="tof"
            questionsKey="personalityitemsQuestions"
            initialValuesKey="personalityitemsInitialValues"
            initialScoresKey="personalityitemsInitialScores"
            dataPrefix="TOF"
        />
    );
};

export default TherapyOrientationQuestionnaire;
