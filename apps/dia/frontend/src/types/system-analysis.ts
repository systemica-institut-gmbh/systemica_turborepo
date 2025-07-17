export interface SystemAnalysisData {
    contextFactor1: string;    // German: Kontextfaktoren1 - Where do you live?
    contextFactor2: string;    // German: Kontextfaktoren2 - What do you work?
    contextFactor3: string;    // German: Kontextfaktoren3 - Which people do you interact with?
    stressFactor1: string;     // German: BelastendeFaktoren1 - Current stressors
    stressFactor2: string;     // German: BelastendeFaktoren2 - Triggering circumstances
    stressFactor3: string;     // German: BelastendeFaktoren3 - Past stressors
    resourceAnalysis1: string; // German: Ressourcenanalyse1 - Personal resources
    resourceAnalysis2: string; // German: Ressourcenanalyse2 - What gives you strength?
    disorderPattern1: string;  // German: StörungsrelevanteMuster1 - Physical patterns
    disorderPattern2: string;  // German: StörungsrelevanteMuster2 - Intrapsychic patterns
    interpersonalPattern1: string; // German: ZwischenmenschlicheMuster1 - Interaction patterns
    interpersonalPattern2: string; // German: ZwischenmenschlicheMuster2 - Communication patterns
    interpersonalPattern3: string; // German: ZwischenmenschlicheMuster3 - Relationship structures
    problemSolvingPattern: string; // German: ProblemfMusterLösungsver1 - Problem-maintaining patterns
    meaningAttribution: string;    // German: Bedeutungsgebungen1 - Meaning attributions
    symptomAsReaction: string;     // German: SymptomalsReaktionKrisen1 - Symptoms as reactions
    jointProblemDef1: string;      // German: GemeinEntwickelteProblem1 - Problem definition
    jointProblemDef2: string;      // German: GemeinEntwickelteProblem2 - Ideal solution
}

export interface SystemAnalysisStep {
    data: SystemAnalysisData;
    stepName: string;     // German: Systemanalyse
} 