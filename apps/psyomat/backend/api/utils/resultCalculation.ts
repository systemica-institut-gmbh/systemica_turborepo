interface FormQuestionOption {
    name: string;
    value: string;
    score: number;
}

interface AssessmentData {
    section: string;
    data: Record<string, any>;
}

interface FormScoreResult {
    systemischetherapie_data: number[];
    verhaltenstherapie_data: number[];
    psychodynamischetherapie_data: number[];
    honestyHumility_data: number[];
    emotionality_data: number[];
    extraversions_data: number[];
    agreeableness_data: number[];
    conscientiousness_data: number[];
    opennesstoExperience_data: number[];
    cubeAnswer: number;
}

export const formScoreData = (assessmentScoreData: AssessmentData[]): FormScoreResult => {
    const formQuestionsOptions: FormQuestionOption[] = [
        { name: "stimme ich nicht zu", value: "starke Ablehnung", score: 1 },
        { name: "stimme ich eher nicht zu", value: "Ablehnung", score: 2 },
        { name: "neutral", value: "neutral", score: 3 },
        { name: "stimme ich eher zu", value: "Zustimmung", score: 4 },
        {
            name: "stimme ich voll und ganz zu",
            value: "starke Zustimmung",
            score: 5,
        },
    ];

    const getReverseValue = (selectedValue: number): number => {
        const numbers = [1, 2, 3, 4, 5];

        // Check if the selected value is within the range of possible values
        if (selectedValue >= 1 && selectedValue <= 5) {
            const index = numbers.indexOf(selectedValue); // Find the index of the selected value
            const reverseIndex = numbers.length - 1 - index; // Calculate the reverse index
            const reverseValue = numbers[reverseIndex]; // Get the reverse value from the array

            return reverseValue;
        } else {
            return 3; // Default to neutral if out of range
        }
    };

    const getActualValue = (value: string): number => {
        const data = formQuestionsOptions?.find((item) => item.value === value);
        return data?.score || 3; // Default to neutral if not found
    };

    // Calculation of various scores

    //systemischetherapie===========================================================

    const tofData = assessmentScoreData.find((item: AssessmentData) => item.section === "tof");
    const tofDataSafe = tofData?.data || {};

    const systemischetherapie_Menschenbild =
        (getActualValue(tofDataSafe["TOF 1"] || "") +
            getActualValue(tofDataSafe["TOF 2"] || "") +
            getActualValue(tofDataSafe["TOF 3"] || "") +
            getActualValue(tofDataSafe["TOF 4"] || "") +
            getActualValue(tofDataSafe["TOF 5"] || "")) /
        5;

    const systemischetherapie_Therapiefokus =
        (getActualValue(tofDataSafe["TOF 6"] || "") +
            getActualValue(tofDataSafe["TOF 7"] || "") +
            getActualValue(tofDataSafe["TOF 8"] || "") +
            getActualValue(tofDataSafe["TOF 9"] || "") +
            getActualValue(tofDataSafe["TOF 10"] || "")) /
        5;

    const systemischetherapie_TherapeutischeHaltung =
        (getActualValue(tofDataSafe["TOF 16"] || "") +
            getActualValue(tofDataSafe["TOF 17"] || "") +
            getActualValue(tofDataSafe["TOF 18"] || "") +
            getActualValue(tofDataSafe["TOF 19"] || "") +
            getActualValue(tofDataSafe["TOF 20"] || "")) /
        5;

    const systemischetherapie_AtiologiePathiologie =
        (getActualValue(tofDataSafe["TOF 11"] || "") +
            getActualValue(tofDataSafe["TOF 12"] || "") +
            getActualValue(tofDataSafe["TOF 13"] || "") +
            getActualValue(tofDataSafe["TOF 14"] || "") +
            getActualValue(tofDataSafe["TOF 15"] || "")) /
        5;

    // Verhaltenstherapie =============================================================

    const Verhaltenstherapie_Menschenbild =
        (getActualValue(tofDataSafe["TOF 21"] || "") +
            getActualValue(tofDataSafe["TOF 22"] || "") +
            getActualValue(tofDataSafe["TOF 23"] || "") +
            getActualValue(tofDataSafe["TOF 24"] || "") +
            getActualValue(tofDataSafe["TOF 25"] || "")) /
        5;

    const Verhaltenstherapie_Therapiefokus =
        (getActualValue(tofDataSafe["TOF 26"] || "") +
            getActualValue(tofDataSafe["TOF 27"] || "") +
            getActualValue(tofDataSafe["TOF 28"] || "") +
            getActualValue(tofDataSafe["TOF 29"] || "") +
            getActualValue(tofDataSafe["TOF 30"] || "")) /
        5;

    const Verhaltenstherapie_TherapeutischeHaltung =
        (getActualValue(tofDataSafe["TOF 36"] || "") +
            getActualValue(tofDataSafe["TOF 37"] || "") +
            getActualValue(tofDataSafe["TOF 38"] || "") +
            getActualValue(tofDataSafe["TOF 39"] || "") +
            getActualValue(tofDataSafe["TOF 40"] || "")) /
        5;

    const Verhaltenstherapie_AtiologiePathiologie =
        (getActualValue(tofDataSafe["TOF 31"] || "") +
            getActualValue(tofDataSafe["TOF 32"] || "") +
            getActualValue(tofDataSafe["TOF 33"] || "") +
            getActualValue(tofDataSafe["TOF 34"] || "") +
            getActualValue(tofDataSafe["TOF 35"] || "")) /
        5;

    // Psychodynamische======================================================

    const Psychodynamische_Therapie_Menschenbild =
        (getActualValue(tofDataSafe["TOF 41"] || "") +
            getActualValue(tofDataSafe["TOF 42"] || "") +
            getActualValue(tofDataSafe["TOF 43"] || "") +
            getActualValue(tofDataSafe["TOF 44"] || "") +
            getActualValue(tofDataSafe["TOF 45"] || "")) /
        5;

    const Psychodynamische_Therapie_Therapiefokus =
        (getActualValue(tofDataSafe["TOF 46"] || "") +
            getActualValue(tofDataSafe["TOF 47"] || "") +
            getActualValue(tofDataSafe["TOF 48"] || "") +
            getActualValue(tofDataSafe["TOF 49"] || "") +
            getActualValue(tofDataSafe["TOF 50"] || "")) /
        5;

    const Psychodynamische_Therapie_TherapeutischeHaltung =
        (getActualValue(tofDataSafe["TOF 56"] || "") +
            getActualValue(tofDataSafe["TOF 57"] || "") +
            getActualValue(tofDataSafe["TOF 58"] || "") +
            getActualValue(tofDataSafe["TOF 59"] || "") +
            getActualValue(tofDataSafe["TOF 60"] || "")) /
        5;

    const Psychodynamische_Therapie_AtiologiePathiologie =
        (getActualValue(tofDataSafe["TOF 51"] || "") +
            getActualValue(tofDataSafe["TOF 52"] || "") +
            getActualValue(tofDataSafe["TOF 53"] || "") +
            getActualValue(tofDataSafe["TOF 54"] || "") +
            getActualValue(tofDataSafe["TOF 55"] || "")) /
        5;

    //HonestyHumility==============================================================

    const hexacoData = assessmentScoreData.find((item: AssessmentData) => item.section === "hexaco");
    const hexacoDataSafe = hexacoData?.data || {};

    const HonestyHumility_Sincerity =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 1"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 25"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 49"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 73"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 97"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 121"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 145"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 169"] || ""))) /
        8;

    const HonestyHumility_Fairness =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 7"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 31"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 55"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 79"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 103"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 127"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 151"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 175"] || ""))) /
        8;

    const HonestyHumility_GreedAvoidance =
        (getActualValue(hexacoDataSafe["HEXACO 13"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 37"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 61"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 85"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 109"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 133"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 157"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 181"] || ""))) /
        8;

    const HonestyHumility_Modesty =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 19"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 43"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 67"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 91"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 115"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 139"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 163"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 187"] || ""))) /
        8;

    // Emotionality====================================================================

    const Emotionality_Fearfulness =
        (getActualValue(hexacoDataSafe["HEXACO 2"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 26"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 50"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 74"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 98"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 122"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 146"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 170"] || ""))) /
        8;

    const Emotionality_Anxiety =
        (getActualValue(hexacoDataSafe["HEXACO 8"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 32"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 56"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 80"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 104"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 128"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 152"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 176"] || "")) /
        8;

    const Emotionality_Dependence =
        (getActualValue(hexacoDataSafe["HEXACO 14"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 38"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 62"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 86"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 110"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 134"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 158"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 182"] || ""))) /
        8;

    const Emotionality_Sentimentality =
        (getActualValue(hexacoDataSafe["HEXACO 20"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 44"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 68"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 92"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 116"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 140"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 164"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 188"] || "")) /
        8;

    // Extraversions=================================================================

    const Extraversion_SocialSelfEsteem =
        (getActualValue(hexacoDataSafe["HEXACO 3"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 27"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 51"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 75"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 99"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 123"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 147"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 171"] || ""))) /
        8;

    const Extraversion_SocialBoldness =
        (getActualValue(hexacoDataSafe["HEXACO 9"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 33"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 57"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 81"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 105"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 129"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 153"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 177"] || ""))) /
        8;

    const Extraversion_Sociability =
        (getActualValue(hexacoDataSafe["HEXACO 15"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 39"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 63"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 87"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 111"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 135"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 159"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 183"] || "")) /
        8;

    const Extraversion_Liveliness =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 21"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 45"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 69"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 93"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 117"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 141"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 165"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 189"] || ""))) /
        8;

    //Agreeableness-----------------------------------------------------------------------------------------

    const Agreeableness_Forgiveness =
        (getActualValue(hexacoDataSafe["HEXACO 4"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 28"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 52"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 76"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 100"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 124"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 148"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 172"] || ""))) /
        8;

    const Agreeableness_Gentleness =
        (getActualValue(hexacoDataSafe["HEXACO 10"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 34"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 58"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 82"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 106"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 130"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 154"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 178"] || ""))) /
        8;

    const Agreeableness_Flexibility =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 16"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 40"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 64"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 88"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 112"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 136"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 160"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 184"] || ""))) /
        8;

    const Agreeableness_Patience =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 22"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 46"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 70"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 94"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 118"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 142"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 166"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 190"] || "")) /
        8;

    //Conscientiousness---------------------

    const Conscientiousness_Organization =
        (getActualValue(hexacoDataSafe["HEXACO 5"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 29"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 53"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 77"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 101"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 125"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 149"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 173"] || ""))) /
        8;

    const Conscientiousness_Diligence =
        (getActualValue(hexacoDataSafe["HEXACO 11"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 35"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 59"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 83"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 107"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 131"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 155"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 179"] || ""))) /
        8;

    const Conscientiousness_Perfectionism =
        (getActualValue(hexacoDataSafe["HEXACO 17"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 41"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 65"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 89"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 113"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 137"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 161"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 185"] || "")) /
        8;

    const Conscientiousness_Prudence =
        (getActualValue(hexacoDataSafe["HEXACO 23"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 47"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 71"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 95"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 119"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 143"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 167"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 191"] || ""))) /
        8;

    //OpennesstoExperience======================================================

    const OpennesstoExperience_AestheticAppreciation =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 6"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 30"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 54"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 78"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 102"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 126"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 150"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 174"] || "")) /
        8;

    const OpennesstoExperience_Inquisitiveness =
        (getActualValue(hexacoDataSafe["HEXACO 12"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 36"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 60"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 84"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 108"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 132"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 156"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 180"] || ""))) /
        8;

    const OpennesstoExperience_Creativity =
        (getReverseValue(getActualValue(hexacoDataSafe["HEXACO 18"] || "")) +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 42"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 66"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 90"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 114"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 138"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 162"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 186"] || ""))) /
        8;

    const OpennesstoExperience_Unconventionality =
        (getActualValue(hexacoDataSafe["HEXACO 24"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 48"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 72"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 96"] || "")) +
            getActualValue(hexacoDataSafe["HEXACO 120"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 144"] || "") +
            getActualValue(hexacoDataSafe["HEXACO 168"] || "") +
            getReverseValue(getActualValue(hexacoDataSafe["HEXACO 192"] || ""))) /
        8;

    // graph array data ======================================================

    const systemischetherapie_data = [
        systemischetherapie_Menschenbild,
        systemischetherapie_Therapiefokus,
        systemischetherapie_TherapeutischeHaltung,
        systemischetherapie_AtiologiePathiologie,
    ];

    const verhaltenstherapie_data = [
        Verhaltenstherapie_Menschenbild,
        Verhaltenstherapie_Therapiefokus,
        Verhaltenstherapie_TherapeutischeHaltung,
        Verhaltenstherapie_AtiologiePathiologie,
    ];

    const psychodynamischetherapie_data = [
        Psychodynamische_Therapie_Menschenbild,
        Psychodynamische_Therapie_Therapiefokus,
        Psychodynamische_Therapie_TherapeutischeHaltung,
        Psychodynamische_Therapie_AtiologiePathiologie,
    ];

    const honestyHumility_data = [
        HonestyHumility_Sincerity,
        HonestyHumility_Fairness,
        HonestyHumility_GreedAvoidance,
        HonestyHumility_Modesty,
    ];

    const emotionality_data = [
        Emotionality_Fearfulness,
        Emotionality_Anxiety,
        Emotionality_Dependence,
        Emotionality_Sentimentality,
    ];

    const extraversions_data = [
        Extraversion_SocialSelfEsteem,
        Extraversion_SocialBoldness,
        Extraversion_Sociability,
        Extraversion_Liveliness,
    ];

    const agreeableness_data = [
        Agreeableness_Forgiveness,
        Agreeableness_Gentleness,
        Agreeableness_Flexibility,
        Agreeableness_Patience,
    ];

    const conscientiousness_data = [
        Conscientiousness_Organization,
        Conscientiousness_Diligence,
        Conscientiousness_Perfectionism,
        Conscientiousness_Prudence,
    ];

    const opennesstoExperience_data = [
        OpennesstoExperience_AestheticAppreciation,
        OpennesstoExperience_Inquisitiveness,
        OpennesstoExperience_Creativity,
        OpennesstoExperience_Unconventionality,
    ];

    const wotData = assessmentScoreData.find((item: AssessmentData) => item.section === "wot");
    const wotDataSafe = wotData?.data || {};
    let cubeAnswer = 0;
    let count = 1;
    for (const key in wotDataSafe) {
        const value = wotDataSafe[key];
        if (
            (count === 1 && value === "no") ||
            (count === 2 && value === "no") ||
            (count === 3 && value === "yes") ||
            (count === 4 && value === "yes") ||
            (count === 5 && value === "yes") ||
            (count === 6 && value === "no") ||
            (count === 7 && value === "yes") ||
            (count === 8 && value === "no") ||
            (count === 9 && value === "yes") ||
            (count === 10 && value === "no") ||
            (count === 11 && value === "no") ||
            (count === 12 && value === "yes") ||
            (count === 13 && value === "no") ||
            (count === 14 && value === "yes") ||
            (count === 15 && value === "no") ||
            (count === 16 && value === "yes") ||
            (count === 17 && value === "no") ||
            (count === 18 && value === "no")
        ) {
            cubeAnswer++;
        }
        count++;
    }

    // Return data
    return {
        systemischetherapie_data,
        verhaltenstherapie_data,
        psychodynamischetherapie_data,
        honestyHumility_data,
        emotionality_data,
        extraversions_data,
        agreeableness_data,
        conscientiousness_data,
        opennesstoExperience_data,
        cubeAnswer,
    };
};

export const radarGraphLabels = () => {
    // Radar graph labels
    const Systemische_Therapie = [
        ["Menschenbild"],
        ["Therapie-", "fokus"],
        ["Therapeutische", "Haltung"],
        ["Ätiologie &", "Pathiologie"],
    ];
    const Verhaltenstherapie = [
        ["Menschenbild"],
        ["Therapie-", "fokus"],
        ["Therapeutische", "Haltung"],
        ["Ätiologie &", "Pathologie"],
    ];
    const Psychodynamische_Therapie = [
        ["Menschenbild"],
        ["Therapie-", "fokus"],
        ["Therapeutische", "Haltung"],
        ["Ätiologie &", "Pathiologie"],
    ];
    const Ehrlichkeit_Bescheidenheit = [
        ["Aufrichtigkeit"],
        ["Beschei-", "denenheit"],
        ["Vermeidung von Gier"],
        ["Fairness"],
    ];
    const Emotionalität = [["Furchtsamkeit"], ["Angstli-", "chkeit"], ["Abhängigkeit"], ["Sentimen-", "talität"]];
    const Extraversion = [
        ["Soziales", "Selbstwertgefühl"],
        ["Soziale", "Kühnheit"],
        ["Geselligkeit"],
        ["Lebhaf-", "tigkeit"],
    ];
    const Verträglichkeit = [["Verzeihung"], ["Sanftheit"], ["Flexibilität"], ["Geduld"]];
    const Gewissenhaftigkeit = [["Organisation"], ["Fleiß"], ["Perfektionismus"], ["Klugheit"]];
    const Offenheit_für_Erfahrungen = [
        ["Ästhetische", "Wertschätzung"],
        ["Wissbe-", "gierde"],
        ["Kreativitat"],
        ["Unkonven-", "tionalität"],
    ];

    return {
        Systemische_Therapie,
        Verhaltenstherapie,
        Psychodynamische_Therapie,
        Ehrlichkeit_Bescheidenheit,
        Emotionalität,
        Extraversion,
        Verträglichkeit,
        Gewissenhaftigkeit,
        Offenheit_für_Erfahrungen,
    };
};
