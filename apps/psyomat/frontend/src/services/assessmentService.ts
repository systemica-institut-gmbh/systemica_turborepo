import axiosInstance from "@utils/axiosInstance";

export interface AssessmentData {
    resultData: any[];
}

export interface AssessmentResponse {
    data: any;
    status: number;
}

export const assessmentService = {
    saveFormData: async (assessmentData: AssessmentData): Promise<AssessmentResponse> => {
        try {
            const response = await axiosInstance.post("/formdata/save", assessmentData, {
                headers: {
                    "Content-Type": "application/json",
                },
            });

            return {
                data: response.data,
                status: response.status,
            };
        } catch (error) {
            console.error("Error submitting assessment data:", error);
            throw error;
        }
    },
};
