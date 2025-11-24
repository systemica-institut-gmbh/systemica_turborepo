import { useStepContext } from "@context/stepContext";

export const formScoreData = () => {
    const { assessmentScoreData: contextAssessmentScoreData } = useStepContext();

    let assessmentScoreData: any = {};

    // Use context data if available (this should have all the merged data from all questionnaires)
    if (contextAssessmentScoreData && Object.keys(contextAssessmentScoreData).length > 0) {
        assessmentScoreData = contextAssessmentScoreData;
    }
    // Fallback to localStorage if context is empty (page refresh case)
    else if (typeof window !== "undefined") {
        const savedData = localStorage.getItem("psyomat_assessmentScoreData");
        if (savedData) {
            try {
                assessmentScoreData = JSON.parse(savedData);
            } catch (error) {
                console.warn("Failed to parse localStorage data:", error);
            }
        }
    }

    const getReverseValue = (selectedValue: number): number => {
        const numbers = [1, 2, 3, 4, 5];

        // Check if the selected value is within the range of possible values
        if (selectedValue >= 1 && selectedValue <= 5) {
            const index = numbers.indexOf(selectedValue); // Find the index of the selected value
            const reverseIndex = numbers.length - 1 - index; // Calculate the reverse index
            const reverseValue = numbers[reverseIndex]; // Get the reverse value from the array

            return reverseValue;
        } else {
            return 0; // Return 0 instead of string for arithmetic operations
        }
    };

    // Add a safe get function to handle undefined values
    const safeGet = (obj: any, key: string, defaultValue: number = 0): number => {
        const value = obj?.[key];
        return typeof value === "number" && !isNaN(value) ? value : defaultValue;
    };

    //systemischetherapie===========================================================

    const systemicTherapyHumanImage =
        (safeGet(assessmentScoreData, "tofgroup1") +
            safeGet(assessmentScoreData, "tofgroup2") +
            safeGet(assessmentScoreData, "tofgroup3") +
            safeGet(assessmentScoreData, "tofgroup4") +
            safeGet(assessmentScoreData, "tofgroup5")) /
        5;

    const systemicTherapyTherapyFocus =
        (safeGet(assessmentScoreData, "tofgroup6") +
            safeGet(assessmentScoreData, "tofgroup7") +
            safeGet(assessmentScoreData, "tofgroup8") +
            safeGet(assessmentScoreData, "tofgroup9") +
            safeGet(assessmentScoreData, "tofgroup10")) /
        5;

    const systemicTherapyTherapeuticAttitude =
        (safeGet(assessmentScoreData, "tofgroup16") +
            safeGet(assessmentScoreData, "tofgroup17") +
            safeGet(assessmentScoreData, "tofgroup18") +
            safeGet(assessmentScoreData, "tofgroup19") +
            safeGet(assessmentScoreData, "tofgroup20")) /
        5;

    const systemicTherapyEtiologyPathology =
        (safeGet(assessmentScoreData, "tofgroup11") +
            safeGet(assessmentScoreData, "tofgroup12") +
            safeGet(assessmentScoreData, "tofgroup13") +
            safeGet(assessmentScoreData, "tofgroup14") +
            safeGet(assessmentScoreData, "tofgroup15")) /
        5;

    // Verhaltenstherapie =============================================================

    const behavioralTherapyHumanImage =
        (safeGet(assessmentScoreData, "tofgroup21") +
            safeGet(assessmentScoreData, "tofgroup22") +
            safeGet(assessmentScoreData, "tofgroup23") +
            safeGet(assessmentScoreData, "tofgroup24") +
            safeGet(assessmentScoreData, "tofgroup25")) /
        5;

    const behavioralTherapyTherapyFocus =
        (safeGet(assessmentScoreData, "tofgroup26") +
            safeGet(assessmentScoreData, "tofgroup27") +
            safeGet(assessmentScoreData, "tofgroup28") +
            safeGet(assessmentScoreData, "tofgroup29") +
            safeGet(assessmentScoreData, "tofgroup30")) /
        5;

    const behavioralTherapyTherapeuticAttitude =
        (safeGet(assessmentScoreData, "tofgroup36") +
            safeGet(assessmentScoreData, "tofgroup37") +
            safeGet(assessmentScoreData, "tofgroup38") +
            safeGet(assessmentScoreData, "tofgroup39") +
            safeGet(assessmentScoreData, "tofgroup40")) /
        5;

    const behavioralTherapyEtiologyPathology =
        (safeGet(assessmentScoreData, "tofgroup31") +
            safeGet(assessmentScoreData, "tofgroup32") +
            safeGet(assessmentScoreData, "tofgroup33") +
            safeGet(assessmentScoreData, "tofgroup34") +
            safeGet(assessmentScoreData, "tofgroup35")) /
        5;

    // Psychodynamische======================================================

    const psychodynamicTherapyHumanImage =
        (safeGet(assessmentScoreData, "tofgroup41") +
            safeGet(assessmentScoreData, "tofgroup42") +
            safeGet(assessmentScoreData, "tofgroup43") +
            safeGet(assessmentScoreData, "tofgroup44") +
            safeGet(assessmentScoreData, "tofgroup45")) /
        5;

    const psychodynamicTherapyTherapyFocus =
        (safeGet(assessmentScoreData, "tofgroup46") +
            safeGet(assessmentScoreData, "tofgroup47") +
            safeGet(assessmentScoreData, "tofgroup48") +
            safeGet(assessmentScoreData, "tofgroup49") +
            safeGet(assessmentScoreData, "tofgroup50")) /
        5;

    const psychodynamicTherapyTherapeuticAttitude =
        (safeGet(assessmentScoreData, "tofgroup56") +
            safeGet(assessmentScoreData, "tofgroup57") +
            safeGet(assessmentScoreData, "tofgroup58") +
            safeGet(assessmentScoreData, "tofgroup59") +
            safeGet(assessmentScoreData, "tofgroup60")) /
        5;

    const psychodynamicTherapyEtiologyPathology =
        (safeGet(assessmentScoreData, "tofgroup51") +
            safeGet(assessmentScoreData, "tofgroup52") +
            safeGet(assessmentScoreData, "tofgroup53") +
            safeGet(assessmentScoreData, "tofgroup54") +
            safeGet(assessmentScoreData, "tofgroup55")) /
        5;

    //HonestyHumility==============================================================

    const honestyHumilitySincerity =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group1")) +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group25")) +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group49")) +
            safeGet(assessmentScoreData, "h51_100group23") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group47")) +
            safeGet(assessmentScoreData, "h101_150group21") +
            safeGet(assessmentScoreData, "h101_150group45") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group19"))) /
        8;

    const honestyHumilityFairness =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group7")) +
            safeGet(assessmentScoreData, "h1_50group31") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group5")) +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group29")) +
            safeGet(assessmentScoreData, "h101_150group3") +
            safeGet(assessmentScoreData, "h101_150group27") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group1")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group25"))) /
        8;

    const honestyHumilityGreedAvoidance =
        (safeGet(assessmentScoreData, "h1_50group13") +
            safeGet(assessmentScoreData, "h1_50group37") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group11")) +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group35")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group9")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group33")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group7")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group31"))) /
        8;

    const honestyHumilityModesty =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group19")) +
            safeGet(assessmentScoreData, "h1_50group43") +
            safeGet(assessmentScoreData, "h51_100group17") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group41")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group15")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group39")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group13")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group37"))) /
        8;

    // Emotionality====================================================================

    const emotionalityFearfulness =
        (safeGet(assessmentScoreData, "h1_50group2") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group26")) +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group50")) +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group24")) +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group48")) +
            safeGet(assessmentScoreData, "h101_150group22") +
            safeGet(assessmentScoreData, "h101_150group46") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group20"))) /
        8;

    const emotionalityAnxiety =
        (safeGet(assessmentScoreData, "h1_50group8") +
            safeGet(assessmentScoreData, "h1_50group32") +
            safeGet(assessmentScoreData, "h51_100group6") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group30")) +
            safeGet(assessmentScoreData, "h101_150group4") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group28")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group2")) +
            safeGet(assessmentScoreData, "h151_200group26")) /
        8;

    const emotionalityDependence =
        (safeGet(assessmentScoreData, "h1_50group14") +
            safeGet(assessmentScoreData, "h1_50group38") +
            safeGet(assessmentScoreData, "h51_100group12") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group36")) +
            safeGet(assessmentScoreData, "h101_150group10") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group34")) +
            safeGet(assessmentScoreData, "h151_200group8") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group32"))) /
        8;

    const emotionalitySentimentality =
        (safeGet(assessmentScoreData, "h1_50group20") +
            safeGet(assessmentScoreData, "h1_50group44") +
            safeGet(assessmentScoreData, "h51_100group18") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group42")) +
            safeGet(assessmentScoreData, "h101_150group16") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group40")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group14")) +
            safeGet(assessmentScoreData, "h151_200group38")) /
        8;

    // Extraversions=================================================================

    const extraversionSocialSelfEsteem =
        (safeGet(assessmentScoreData, "h1_50group3") +
            safeGet(assessmentScoreData, "h1_50group27") +
            safeGet(assessmentScoreData, "h51_100group1") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group25")) +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group49")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group23")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group47")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group21"))) /
        8;

    const extraversionSocialBoldness =
        (safeGet(assessmentScoreData, "h1_50group9") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group33")) +
            safeGet(assessmentScoreData, "h51_100group7") +
            safeGet(assessmentScoreData, "h51_100group31") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group5")) +
            safeGet(assessmentScoreData, "h101_150group29") +
            safeGet(assessmentScoreData, "h151_200group3") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group27"))) /
        8;

    const extraversionSociability =
        (safeGet(assessmentScoreData, "h1_50group15") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group39")) +
            safeGet(assessmentScoreData, "h51_100group13") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group37")) +
            safeGet(assessmentScoreData, "h101_150group11") +
            safeGet(assessmentScoreData, "h101_150group35") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group9")) +
            safeGet(assessmentScoreData, "h151_200group33")) /
        8;

    const extraversionLiveliness =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group21")) +
            safeGet(assessmentScoreData, "h1_50group45") +
            safeGet(assessmentScoreData, "h51_100group19") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group43")) +
            safeGet(assessmentScoreData, "h101_150group17") +
            safeGet(assessmentScoreData, "h101_150group41") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group15")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group39"))) /
        8;

    //Agreeableness-----------------------------------------------------------------------------------------

    const agreeablenessForgiveness =
        (safeGet(assessmentScoreData, "h1_50group4") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group28")) +
            safeGet(assessmentScoreData, "h51_100group2") +
            safeGet(assessmentScoreData, "h51_100group26") +
            safeGet(assessmentScoreData, "h51_100group50") +
            safeGet(assessmentScoreData, "h101_150group24") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group48")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group22"))) /
        8;

    const agreeablenessGentleness =
        (safeGet(assessmentScoreData, "h1_50group10") +
            safeGet(assessmentScoreData, "h1_50group34") +
            safeGet(assessmentScoreData, "h51_100group8") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group32")) +
            safeGet(assessmentScoreData, "h101_150group6") +
            safeGet(assessmentScoreData, "h101_150group30") +
            safeGet(assessmentScoreData, "h151_200group4") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group28"))) /
        8;

    const agreeablenessFlexibility =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group16")) +
            safeGet(assessmentScoreData, "h1_50group40") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group14")) +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group38")) +
            safeGet(assessmentScoreData, "h101_150group12") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group36")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group10")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group34"))) /
        8;

    const agreeablenessPatience =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group22")) +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group46")) +
            safeGet(assessmentScoreData, "h51_100group20") +
            safeGet(assessmentScoreData, "h51_100group44") +
            safeGet(assessmentScoreData, "h101_150group18") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group42")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group16")) +
            safeGet(assessmentScoreData, "h151_200group40")) /
        8;

    //Conscientiousness---------------------

    const conscientiousnessOrganization =
        (safeGet(assessmentScoreData, "h1_50group5") +
            safeGet(assessmentScoreData, "h1_50group29") +
            safeGet(assessmentScoreData, "h51_100group3") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group27")) +
            safeGet(assessmentScoreData, "h101_150group1") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group25")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group49")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group23"))) /
        8;

    const conscientiousnessDiligence =
        (safeGet(assessmentScoreData, "h1_50group11") +
            safeGet(assessmentScoreData, "h1_50group35") +
            safeGet(assessmentScoreData, "h51_100group9") +
            safeGet(assessmentScoreData, "h51_100group33") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group7")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group31")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group5")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group29"))) /
        8;

    const conscientiousnessPerfectionism =
        (safeGet(assessmentScoreData, "h1_50group17") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group41")) +
            safeGet(assessmentScoreData, "h51_100group15") +
            safeGet(assessmentScoreData, "h51_100group39") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group13")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group37")) +
            safeGet(assessmentScoreData, "h151_200group11") +
            safeGet(assessmentScoreData, "h151_200group35")) /
        8;

    const conscientiousnessPrudence =
        (safeGet(assessmentScoreData, "h1_50group23") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group47")) +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group21")) +
            safeGet(assessmentScoreData, "h51_100group45") +
            safeGet(assessmentScoreData, "h101_150group19") +
            safeGet(assessmentScoreData, "h101_150group43") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group17")) +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group41"))) /
        8;

    //OpennesstoExperience======================================================

    const opennessToExperienceAestheticAppreciation =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group6")) +
            safeGet(assessmentScoreData, "h1_50group30") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group4")) +
            safeGet(assessmentScoreData, "h51_100group28") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group2")) +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group26")) +
            safeGet(assessmentScoreData, "h101_150group50") +
            safeGet(assessmentScoreData, "h151_200group24")) /
        8;

    const opennessToExperienceInquisitiveness =
        (safeGet(assessmentScoreData, "h1_50group12") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group36")) +
            safeGet(assessmentScoreData, "h51_100group10") +
            safeGet(assessmentScoreData, "h51_100group34") +
            safeGet(assessmentScoreData, "h101_150group8") +
            getReverseValue(safeGet(assessmentScoreData, "h101_150group32")) +
            safeGet(assessmentScoreData, "h151_200group6") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group30"))) /
        8;

    const opennessToExperienceCreativity =
        (getReverseValue(safeGet(assessmentScoreData, "h1_50group18")) +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group42")) +
            safeGet(assessmentScoreData, "h51_100group16") +
            safeGet(assessmentScoreData, "h51_100group40") +
            safeGet(assessmentScoreData, "h101_150group14") +
            safeGet(assessmentScoreData, "h101_150group38") +
            safeGet(assessmentScoreData, "h151_200group12") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group36"))) /
        8;

    const opennessToExperienceUnconventionality =
        (safeGet(assessmentScoreData, "h1_50group24") +
            getReverseValue(safeGet(assessmentScoreData, "h1_50group48")) +
            safeGet(assessmentScoreData, "h51_100group22") +
            getReverseValue(safeGet(assessmentScoreData, "h51_100group46")) +
            safeGet(assessmentScoreData, "h101_150group20") +
            safeGet(assessmentScoreData, "h101_150group44") +
            safeGet(assessmentScoreData, "h151_200group18") +
            getReverseValue(safeGet(assessmentScoreData, "h151_200group42"))) /
        8;

    // graph array data ======================================================

    const systemicTherapyData = [
        systemicTherapyHumanImage,
        systemicTherapyTherapyFocus,
        systemicTherapyTherapeuticAttitude,
        systemicTherapyEtiologyPathology,
    ].map((val) => (isNaN(val) ? 0 : val));

    const behavioralTherapyData = [
        behavioralTherapyHumanImage,
        behavioralTherapyTherapyFocus,
        behavioralTherapyTherapeuticAttitude,
        behavioralTherapyEtiologyPathology,
    ].map((val) => (isNaN(val) ? 0 : val));

    const psychodynamicTherapyData = [
        psychodynamicTherapyHumanImage,
        psychodynamicTherapyTherapyFocus,
        psychodynamicTherapyTherapeuticAttitude,
        psychodynamicTherapyEtiologyPathology,
    ].map((val) => (isNaN(val) ? 0 : val));

    const honestyHumilityData = [
        honestyHumilitySincerity,
        honestyHumilityFairness,
        honestyHumilityGreedAvoidance,
        honestyHumilityModesty,
    ].map((val) => (isNaN(val) ? 0 : val));

    const emotionalityData = [
        emotionalityFearfulness,
        emotionalityAnxiety,
        emotionalityDependence,
        emotionalitySentimentality,
    ].map((val) => (isNaN(val) ? 0 : val));

    const extraversionData = [
        extraversionSocialSelfEsteem,
        extraversionSocialBoldness,
        extraversionSociability,
        extraversionLiveliness,
    ].map((val) => (isNaN(val) ? 0 : val));

    const agreeablenessData = [
        agreeablenessForgiveness,
        agreeablenessGentleness,
        agreeablenessFlexibility,
        agreeablenessPatience,
    ].map((val) => (isNaN(val) ? 0 : val));

    const conscientiousnessData = [
        conscientiousnessOrganization,
        conscientiousnessDiligence,
        conscientiousnessPerfectionism,
        conscientiousnessPrudence,
    ].map((val) => (isNaN(val) ? 0 : val));

    const opennessToExperienceData = [
        opennessToExperienceAestheticAppreciation,
        opennessToExperienceInquisitiveness,
        opennessToExperienceCreativity,
        opennessToExperienceUnconventionality,
    ].map((val) => (isNaN(val) ? 0 : val));

    const cubeAnswer = safeGet(assessmentScoreData, "cubeAnswer", 0);

    const userEmail = assessmentScoreData?.email || "";

    const result = {
        systemicTherapyData,
        behavioralTherapyData,
        psychodynamicTherapyData,
        honestyHumilityData,
        emotionalityData,
        extraversionData,
        agreeablenessData,
        conscientiousnessData,
        opennessToExperienceData,
        cubeAnswer,
        userEmail,
    };

    // Validate arrays
    const validateArray = (arr: number[], name: string) => {
        if (!Array.isArray(arr) || arr.length !== 4) {
            return [0, 0, 0, 0];
        }
        if (arr.some((val) => isNaN(val) || typeof val !== "number")) {
            return arr.map((val) => (isNaN(val) || typeof val !== "number" ? 0 : val));
        }
        return arr;
    };

    const validatedResult = {
        systemicTherapyData: validateArray(systemicTherapyData, "systemicTherapyData"),
        behavioralTherapyData: validateArray(behavioralTherapyData, "behavioralTherapyData"),
        psychodynamicTherapyData: validateArray(psychodynamicTherapyData, "psychodynamicTherapyData"),
        honestyHumilityData: validateArray(honestyHumilityData, "honestyHumilityData"),
        emotionalityData: validateArray(emotionalityData, "emotionalityData"),
        extraversionData: validateArray(extraversionData, "extraversionData"),
        agreeablenessData: validateArray(agreeablenessData, "agreeablenessData"),
        conscientiousnessData: validateArray(conscientiousnessData, "conscientiousnessData"),
        opennessToExperienceData: validateArray(opennessToExperienceData, "opennessToExperienceData"),
        cubeAnswer,
        userEmail,
    };

    return validatedResult;
};

export const radarGraphLabels = () => {
    const systemicTherapy = [
        ["Menschenbild"],
        ["Therapie-", "fokus"],
        ["Therapeutische", "Haltung"],
        ["Ätiologie &", "Pathiologie"],
    ];
    const behavioralTherapy = [
        ["Menschenbild"],
        ["Therapie-", "fokus"],
        ["Therapeutische", "Haltung"],
        ["Ätiologie &", "Pathiologie"],
    ];
    const psychodynamicTherapy = [
        ["Menschenbild"],
        ["Therapie-", "fokus"],
        ["Therapeutische", "Haltung"],
        ["Ätiologie &", "Pathiologie"],
    ];
    const honestyHumility = [["Aufrichtigkeit"], ["Beschei-", "denenheit"], ["Vermeidung von Gier"], ["Fairness"]];
    const emotionality = [["Furchtsamkeit"], ["Angstli-", "chkeit"], ["Abhängigkeit"], ["Sentimen-", "talität"]];
    const extraversion = [
        ["Soziales", "Selbstwertgefühl"],
        ["Soziale", "Kühnheit"],
        ["Geselligkeit"],
        ["Lebhaf-", "tigkeit"],
    ];
    const agreeableness = [["Verzeihung"], ["Sanftheit"], ["Flexibilität"], ["Geduld"]];
    const conscientiousness = [["Organisation"], ["Fleiß"], ["Perfektionismus"], ["Klugheit"]];
    const opennessToExperience = [
        ["Ästhetische", "Wertschätzung"],
        ["Wissbe-", "gierde"],
        ["Kreativitat"],
        ["Unkonven-", "tionalität"],
    ];

    return {
        systemicTherapy,
        behavioralTherapy,
        psychodynamicTherapy,
        honestyHumility,
        emotionality,
        extraversion,
        agreeableness,
        conscientiousness,
        opennessToExperience,
    };
};
