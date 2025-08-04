import { useStepContext } from "@context/stepContext";

export const formScoreData = () => {
    const { assessmentData } = useStepContext();
    const assessmentScoreData = assessmentData ? JSON.parse(assessmentData.assestment_1a_2) : {};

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

    //systemischetherapie===========================================================

    const systemischetherapie_Menschenbild =
        (assessmentScoreData.tofgroup1 +
            assessmentScoreData.tofgroup2 +
            assessmentScoreData.tofgroup3 +
            assessmentScoreData.tofgroup4 +
            assessmentScoreData.tofgroup5) /
        5;

    const systemischetherapie_Therapiefokus =
        (assessmentScoreData.tofgroup6 +
            assessmentScoreData.tofgroup7 +
            assessmentScoreData.tofgroup8 +
            assessmentScoreData.tofgroup9 +
            assessmentScoreData.tofgroup10) /
        5;

    const systemischetherapie_TherapeutischeHaltung =
        (assessmentScoreData.tofgroup16 +
            assessmentScoreData.tofgroup17 +
            assessmentScoreData.tofgroup18 +
            assessmentScoreData.tofgroup19 +
            assessmentScoreData.tofgroup20) /
        5;

    const systemischetherapie_AtiologiePathiologie =
        (assessmentScoreData.tofgroup11 +
            assessmentScoreData.tofgroup12 +
            assessmentScoreData.tofgroup13 +
            assessmentScoreData.tofgroup14 +
            assessmentScoreData.tofgroup15) /
        5;

    // Verhaltenstherapie =============================================================

    const Verhaltenstherapie_Menschenbild =
        (assessmentScoreData.tofgroup21 +
            assessmentScoreData.tofgroup22 +
            assessmentScoreData.tofgroup23 +
            assessmentScoreData.tofgroup24 +
            assessmentScoreData.tofgroup25) /
        5;

    const Verhaltenstherapie_Therapiefokus =
        (assessmentScoreData.tofgroup26 +
            assessmentScoreData.tofgroup27 +
            assessmentScoreData.tofgroup28 +
            assessmentScoreData.tofgroup29 +
            assessmentScoreData.tofgroup30) /
        5;

    const Verhaltenstherapie_TherapeutischeHaltung =
        (assessmentScoreData.tofgroup36 +
            assessmentScoreData.tofgroup37 +
            assessmentScoreData.tofgroup38 +
            assessmentScoreData.tofgroup39 +
            assessmentScoreData.tofgroup40) /
        5;

    const Verhaltenstherapie_AtiologiePathiologie =
        (assessmentScoreData.tofgroup31 +
            assessmentScoreData.tofgroup32 +
            assessmentScoreData.tofgroup33 +
            assessmentScoreData.tofgroup34 +
            assessmentScoreData.tofgroup35) /
        5;

    // Psychodynamische======================================================

    const Psychodynamische_Therapie_Menschenbild =
        (assessmentScoreData.tofgroup41 +
            assessmentScoreData.tofgroup42 +
            assessmentScoreData.tofgroup43 +
            assessmentScoreData.tofgroup44 +
            assessmentScoreData.tofgroup45) /
        5;

    const Psychodynamische_Therapie_Therapiefokus =
        (assessmentScoreData.tofgroup46 +
            assessmentScoreData.tofgroup47 +
            assessmentScoreData.tofgroup48 +
            assessmentScoreData.tofgroup49 +
            assessmentScoreData.tofgroup50) /
        5;

    const Psychodynamische_Therapie_TherapeutischeHaltung =
        (assessmentScoreData.tofgroup56 +
            assessmentScoreData.tofgroup57 +
            assessmentScoreData.tofgroup58 +
            assessmentScoreData.tofgroup59 +
            assessmentScoreData.tofgroup60) /
        5;

    const Psychodynamische_Therapie_AtiologiePathiologie =
        (assessmentScoreData.tofgroup51 +
            assessmentScoreData.tofgroup52 +
            assessmentScoreData.tofgroup53 +
            assessmentScoreData.tofgroup54 +
            assessmentScoreData.tofgroup55) /
        5;

    //HonestyHumility==============================================================

    const HonestyHumility_Sincerity =
        (getReverseValue(assessmentScoreData.h1_50group1) +
            getReverseValue(assessmentScoreData.h1_50group25) +
            getReverseValue(assessmentScoreData.h1_50group49) +
            assessmentScoreData.h51_100group23 +
            getReverseValue(assessmentScoreData.h51_100group47) +
            assessmentScoreData.h101_150group21 +
            assessmentScoreData.h101_150group45 +
            getReverseValue(assessmentScoreData.h151_200group19)) /
        8;

    const HonestyHumility_Fairness =
        (getReverseValue(assessmentScoreData.h1_50group7) +
            assessmentScoreData.h1_50group31 +
            getReverseValue(assessmentScoreData.h51_100group5) +
            getReverseValue(assessmentScoreData.h51_100group29) +
            assessmentScoreData.h101_150group3 +
            assessmentScoreData.h101_150group27 +
            getReverseValue(assessmentScoreData.h151_200group1) +
            getReverseValue(assessmentScoreData.h151_200group25)) /
        8;

    const HonestyHumility_GreedAvoidance =
        (assessmentScoreData.h1_50group13 +
            assessmentScoreData.h1_50group37 +
            getReverseValue(assessmentScoreData.h51_100group11) +
            getReverseValue(assessmentScoreData.h51_100group35) +
            getReverseValue(assessmentScoreData.h101_150group9) +
            getReverseValue(assessmentScoreData.h101_150group33) +
            getReverseValue(assessmentScoreData.h151_200group7) +
            getReverseValue(assessmentScoreData.h151_200group31)) /
        8;

    const HonestyHumility_Modesty =
        (getReverseValue(assessmentScoreData.h1_50group19) +
            assessmentScoreData.h1_50group43 +
            assessmentScoreData.h51_100group17 +
            getReverseValue(assessmentScoreData.h51_100group41) +
            getReverseValue(assessmentScoreData.h101_150group15) +
            getReverseValue(assessmentScoreData.h101_150group39) +
            getReverseValue(assessmentScoreData.h151_200group13) +
            getReverseValue(assessmentScoreData.h151_200group37)) /
        8;

    // Emotionality====================================================================

    const Emotionality_Fearfulness =
        (assessmentScoreData.h1_50group2 +
            getReverseValue(assessmentScoreData.h1_50group26) +
            getReverseValue(assessmentScoreData.h1_50group50) +
            getReverseValue(assessmentScoreData.h51_100group24) +
            getReverseValue(assessmentScoreData.h51_100group48) +
            assessmentScoreData.h101_150group22 +
            assessmentScoreData.h101_150group46 +
            getReverseValue(assessmentScoreData.h151_200group20)) /
        8;

    const Emotionality_Anxiety =
        (assessmentScoreData.h1_50group8 +
            assessmentScoreData.h1_50group32 +
            assessmentScoreData.h51_100group6 +
            getReverseValue(assessmentScoreData.h51_100group30) +
            assessmentScoreData.h101_150group4 +
            getReverseValue(assessmentScoreData.h101_150group28) +
            getReverseValue(assessmentScoreData.h151_200group2) +
            assessmentScoreData.h151_200group26) /
        8;

    const Emotionality_Dependence =
        (assessmentScoreData.h1_50group14 +
            assessmentScoreData.h1_50group38 +
            assessmentScoreData.h51_100group12 +
            getReverseValue(assessmentScoreData.h51_100group36) +
            assessmentScoreData.h101_150group10 +
            getReverseValue(assessmentScoreData.h101_150group34) +
            assessmentScoreData.h151_200group8 +
            getReverseValue(assessmentScoreData.h151_200group32)) /
        8;

    const Emotionality_Sentimentality =
        (assessmentScoreData.h1_50group20 +
            assessmentScoreData.h1_50group44 +
            assessmentScoreData.h51_100group18 +
            getReverseValue(assessmentScoreData.h51_100group42) +
            assessmentScoreData.h101_150group16 +
            getReverseValue(assessmentScoreData.h101_150group40) +
            getReverseValue(assessmentScoreData.h151_200group14) +
            assessmentScoreData.h151_200group38) /
        8;

    // Extraversions=================================================================

    const Extraversion_SocialSelfEsteem =
        (assessmentScoreData.h1_50group3 +
            assessmentScoreData.h1_50group27 +
            assessmentScoreData.h51_100group1 +
            getReverseValue(assessmentScoreData.h51_100group25) +
            getReverseValue(assessmentScoreData.h51_100group49) +
            getReverseValue(assessmentScoreData.h101_150group23) +
            getReverseValue(assessmentScoreData.h101_150group47) +
            getReverseValue(assessmentScoreData.h151_200group21)) /
        8;

    const Extraversion_SocialBoldness =
        (assessmentScoreData.h1_50group9 +
            getReverseValue(assessmentScoreData.h1_50group33) +
            assessmentScoreData.h51_100group7 +
            assessmentScoreData.h51_100group31 +
            getReverseValue(assessmentScoreData.h101_150group5) +
            assessmentScoreData.h101_150group29 +
            assessmentScoreData.h151_200group3 +
            getReverseValue(assessmentScoreData.h151_200group27)) /
        8;

    const Extraversion_Sociability =
        (assessmentScoreData.h1_50group15 +
            getReverseValue(assessmentScoreData.h1_50group39) +
            assessmentScoreData.h51_100group13 +
            getReverseValue(assessmentScoreData.h51_100group37) +
            assessmentScoreData.h101_150group11 +
            assessmentScoreData.h101_150group35 +
            getReverseValue(assessmentScoreData.h151_200group9) +
            assessmentScoreData.h151_200group33) /
        8;

    const Extraversion_Liveliness =
        (getReverseValue(assessmentScoreData.h1_50group21) +
            assessmentScoreData.h1_50group45 +
            assessmentScoreData.h51_100group19 +
            getReverseValue(assessmentScoreData.h51_100group43) +
            assessmentScoreData.h101_150group17 +
            assessmentScoreData.h101_150group41 +
            getReverseValue(assessmentScoreData.h151_200group15) +
            getReverseValue(assessmentScoreData.h151_200group39)) /
        8;

    //Agreeableness-----------------------------------------------------------------------------------------

    const Agreeableness_Forgiveness =
        (assessmentScoreData.h1_50group4 +
            getReverseValue(assessmentScoreData.h1_50group28) +
            assessmentScoreData.h51_100group2 +
            assessmentScoreData.h51_100group26 +
            assessmentScoreData.h51_100group50 +
            assessmentScoreData.h101_150group24 +
            getReverseValue(assessmentScoreData.h101_150group48) +
            getReverseValue(assessmentScoreData.h151_200group22)) /
        8;

    const Agreeableness_Gentleness =
        (assessmentScoreData.h1_50group10 +
            assessmentScoreData.h1_50group34 +
            assessmentScoreData.h51_100group8 +
            getReverseValue(assessmentScoreData.h51_100group32) +
            assessmentScoreData.h101_150group6 +
            assessmentScoreData.h101_150group30 +
            assessmentScoreData.h151_200group4 +
            getReverseValue(assessmentScoreData.h151_200group28)) /
        8;

    const Agreeableness_Flexibility =
        (getReverseValue(assessmentScoreData.h1_50group16) +
            assessmentScoreData.h1_50group40 +
            getReverseValue(assessmentScoreData.h51_100group14) +
            getReverseValue(assessmentScoreData.h51_100group38) +
            assessmentScoreData.h101_150group12 +
            getReverseValue(assessmentScoreData.h101_150group36) +
            getReverseValue(assessmentScoreData.h151_200group10) +
            getReverseValue(assessmentScoreData.h151_200group34)) /
        8;

    const Agreeableness_Patience =
        (getReverseValue(assessmentScoreData.h1_50group22) +
            getReverseValue(assessmentScoreData.h1_50group46) +
            assessmentScoreData.h51_100group20 +
            assessmentScoreData.h51_100group44 +
            assessmentScoreData.h101_150group18 +
            getReverseValue(assessmentScoreData.h101_150group42) +
            getReverseValue(assessmentScoreData.h151_200group16) +
            assessmentScoreData.h151_200group40) /
        8;

    //Conscientiousness---------------------

    const Conscientiousness_Organization =
        (assessmentScoreData.h1_50group5 +
            assessmentScoreData.h1_50group29 +
            assessmentScoreData.h51_100group3 +
            getReverseValue(assessmentScoreData.h51_100group27) +
            assessmentScoreData.h101_150group1 +
            getReverseValue(assessmentScoreData.h101_150group25) +
            getReverseValue(assessmentScoreData.h101_150group49) +
            getReverseValue(assessmentScoreData.h151_200group23)) /
        8;

    const Conscientiousness_Diligence =
        (assessmentScoreData.h1_50group11 +
            assessmentScoreData.h1_50group35 +
            assessmentScoreData.h51_100group9 +
            assessmentScoreData.h51_100group33 +
            getReverseValue(assessmentScoreData.h101_150group7) +
            getReverseValue(assessmentScoreData.h101_150group31) +
            getReverseValue(assessmentScoreData.h151_200group5) +
            getReverseValue(assessmentScoreData.h151_200group29)) /
        8;

    const Conscientiousness_Perfectionism =
        (assessmentScoreData.h1_50group17 +
            getReverseValue(assessmentScoreData.h1_50group41) +
            assessmentScoreData.h51_100group15 +
            assessmentScoreData.h51_100group39 +
            getReverseValue(assessmentScoreData.h101_150group13) +
            getReverseValue(assessmentScoreData.h101_150group37) +
            assessmentScoreData.h151_200group11 +
            assessmentScoreData.h151_200group35) /
        8;

    const Conscientiousness_Prudence =
        (assessmentScoreData.h1_50group23 +
            getReverseValue(assessmentScoreData.h1_50group47) +
            getReverseValue(assessmentScoreData.h51_100group21) +
            assessmentScoreData.h51_100group45 +
            assessmentScoreData.h101_150group19 +
            assessmentScoreData.h101_150group43 +
            getReverseValue(assessmentScoreData.h151_200group17) +
            getReverseValue(assessmentScoreData.h151_200group41)) /
        8;

    //OpennesstoExperience======================================================

    const OpennesstoExperience_AestheticAppreciation =
        (getReverseValue(assessmentScoreData.h1_50group6) +
            assessmentScoreData.h1_50group30 +
            getReverseValue(assessmentScoreData.h51_100group4) +
            assessmentScoreData.h51_100group28 +
            getReverseValue(assessmentScoreData.h101_150group2) +
            getReverseValue(assessmentScoreData.h101_150group26) +
            assessmentScoreData.h101_150group50 +
            assessmentScoreData.h151_200group24) /
        8;

    const OpennesstoExperience_Inquisitiveness =
        (assessmentScoreData.h1_50group12 +
            getReverseValue(assessmentScoreData.h1_50group36) +
            assessmentScoreData.h51_100group10 +
            assessmentScoreData.h51_100group34 +
            assessmentScoreData.h101_150group8 +
            getReverseValue(assessmentScoreData.h101_150group32) +
            assessmentScoreData.h151_200group6 +
            getReverseValue(assessmentScoreData.h151_200group30)) /
        8;

    const OpennesstoExperience_Creativity =
        (getReverseValue(assessmentScoreData.h1_50group18) +
            getReverseValue(assessmentScoreData.h1_50group42) +
            assessmentScoreData.h51_100group16 +
            assessmentScoreData.h51_100group40 +
            assessmentScoreData.h101_150group14 +
            assessmentScoreData.h101_150group38 +
            assessmentScoreData.h151_200group12 +
            getReverseValue(assessmentScoreData.h151_200group36)) /
        8;

    const OpennesstoExperience_Unconventionality =
        (assessmentScoreData.h1_50group24 +
            getReverseValue(assessmentScoreData.h1_50group48) +
            assessmentScoreData.h51_100group22 +
            getReverseValue(assessmentScoreData.h51_100group46) +
            assessmentScoreData.h101_150group20 +
            assessmentScoreData.h101_150group44 +
            assessmentScoreData.h151_200group18 +
            getReverseValue(assessmentScoreData.h151_200group42)) /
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

    const cubeAnswer = assessmentScoreData.cubeAnswer;

    const userEmail = assessmentScoreData.email;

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
        userEmail,
    };
};

export const radarGraphLabels = () => {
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
        ["Ätiologie &", "Pathiologie"],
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
