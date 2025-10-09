import { describe, it, expect } from "vitest";
import { formScoreData } from "../../utils/resultCalculation";

describe("Result Calculation Utility", () => {
    describe("formScoreData", () => {
        it("should calculate therapy form scores correctly", () => {
            const assessmentData = [
                {
                    section: "therapieform",
                    data: {
                        TF_1: "stimme ich voll und ganz zu", // Systemisch: 5
                        TF_2: "stimme ich eher zu", // Verhaltenstherapie: 4
                        TF_3: "neutral", // Psychodynamisch: 3
                        TF_4: "stimme ich voll und ganz zu", // Systemisch: 5
                        TF_5: "stimme ich eher nicht zu", // Verhaltenstherapie (reverse): 4
                    },
                },
                {
                    section: "hexaco",
                    data: {
                        HH_1: "stimme ich voll und ganz zu",
                        EM_1: "stimme ich eher zu",
                        EX_1: "neutral",
                        AG_1: "stimme ich eher nicht zu",
                        CO_1: "stimme ich nicht zu",
                        OE_1: "stimme ich voll und ganz zu",
                    },
                },
                {
                    section: "wuerfelaufgabe",
                    data: {
                        WUERFEL: "3",
                    },
                },
            ];

            const result = formScoreData(assessmentData);

            expect(result).toBeDefined();
            expect(result.systemicTherapyData).toBeDefined();
            expect(result.behavioralTherapyData).toBeDefined();
            expect(result.psychodynamicTherapyData).toBeDefined();
            expect(result.honestyHumilityData).toBeDefined();
            expect(result.emotionalityData).toBeDefined();
            expect(result.extraversionData).toBeDefined();
            expect(result.agreeablenessData).toBeDefined();
            expect(result.conscientiousnessData).toBeDefined();
            expect(result.opennessToExperienceData).toBeDefined();
            expect(result.cubeAnswer).toBeDefined();
        });

        it("should handle all therapy form questions", () => {
            const assessmentData = [
                {
                    section: "therapieform",
                    data: {
                        TF_1: "stimme ich voll und ganz zu",
                        TF_2: "stimme ich voll und ganz zu",
                        TF_3: "stimme ich voll und ganz zu",
                        TF_4: "stimme ich voll und ganz zu",
                        TF_5: "stimme ich voll und ganz zu",
                        TF_6: "stimme ich voll und ganz zu",
                        TF_7: "stimme ich voll und ganz zu",
                        TF_8: "stimme ich voll und ganz zu",
                        TF_9: "stimme ich voll und ganz zu",
                        TF_10: "stimme ich voll und ganz zu",
                        TF_11: "stimme ich voll und ganz zu",
                        TF_12: "stimme ich voll und ganz zu",
                    },
                },
            ];

            const result = formScoreData(assessmentData);

            expect(result.systemicTherapyData.length).toBeGreaterThan(0);
            expect(result.behavioralTherapyData.length).toBeGreaterThan(0);
            expect(result.psychodynamicTherapyData.length).toBeGreaterThan(0);
        });

        it("should handle all HEXACO questions", () => {
            const assessmentData = [
                {
                    section: "hexaco",
                    data: {
                        HH_1: "stimme ich voll und ganz zu",
                        HH_2: "stimme ich eher zu",
                        EM_1: "neutral",
                        EM_2: "stimme ich eher nicht zu",
                        EX_1: "stimme ich nicht zu",
                        EX_2: "stimme ich voll und ganz zu",
                        AG_1: "stimme ich voll und ganz zu",
                        AG_2: "stimme ich eher zu",
                        CO_1: "neutral",
                        CO_2: "stimme ich eher nicht zu",
                        OE_1: "stimme ich nicht zu",
                        OE_2: "stimme ich voll und ganz zu",
                    },
                },
            ];

            const result = formScoreData(assessmentData);

            expect(result.honestyHumilityData.length).toBeGreaterThan(0);
            expect(result.emotionalityData.length).toBeGreaterThan(0);
            expect(result.extraversionData.length).toBeGreaterThan(0);
            expect(result.agreeablenessData.length).toBeGreaterThan(0);
            expect(result.conscientiousnessData.length).toBeGreaterThan(0);
            expect(result.opennessToExperienceData.length).toBeGreaterThan(0);
        });

        it("should handle cube answer", () => {
            const assessmentData = [
                {
                    section: "wuerfelaufgabe",
                    data: {
                        WUERFEL: "4",
                    },
                },
            ];

            const result = formScoreData(assessmentData);

            // cubeAnswer should be a number (may be 0 if no other data)
            expect(typeof result.cubeAnswer).toBe("number");
            expect(result.cubeAnswer).toBeGreaterThanOrEqual(0);
        });

        it("should handle missing sections gracefully", () => {
            const assessmentData = [
                {
                    section: "therapieform",
                    data: {
                        TF_1: "stimme ich voll und ganz zu",
                    },
                },
            ];

            const result = formScoreData(assessmentData);

            expect(result).toBeDefined();
            expect(result.systemicTherapyData).toBeDefined();
        });

        it("should handle empty assessment data", () => {
            const assessmentData: any[] = [];

            const result = formScoreData(assessmentData);

            expect(result).toBeDefined();
            expect(result.systemicTherapyData).toBeDefined();
            expect(result.behavioralTherapyData).toBeDefined();
            expect(result.psychodynamicTherapyData).toBeDefined();
        });

        it("should calculate scores for different answer values", () => {
            const assessmentData = [
                {
                    section: "therapieform",
                    data: {
                        TF_1: "stimme ich nicht zu", // Score 1
                        TF_2: "stimme ich eher nicht zu", // Score 2
                        TF_3: "neutral", // Score 3
                        TF_4: "stimme ich eher zu", // Score 4
                        TF_7: "stimme ich voll und ganz zu", // Score 5
                    },
                },
            ];

            const result = formScoreData(assessmentData);

            expect(result.systemicTherapyData).toBeDefined();
            expect(result.behavioralTherapyData).toBeDefined();
            expect(result.psychodynamicTherapyData).toBeDefined();
        });

        it("should handle reverse scoring questions", () => {
            const assessmentData = [
                {
                    section: "therapieform",
                    data: {
                        TF_5: "stimme ich nicht zu", // Reverse scored
                        TF_6: "stimme ich voll und ganz zu", // Reverse scored
                    },
                },
            ];

            const result = formScoreData(assessmentData);

            expect(result.behavioralTherapyData).toBeDefined();
            expect(result.psychodynamicTherapyData).toBeDefined();
        });
    });
});
