import axiosInstance from "@utils/axiosInstance";

interface KontaktFormData {
    salutation: string;
    title?: string;
    firstName: string;
    lastName: string;
    email: string;
    message: string;
    attachment?: File;
}

export const kontaktsService = {
    submit: async (formData: FormData): Promise<any> => {
        try {
            const response = await axiosInstance.post("/kontakts/submit", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            return response.data;
        } catch (error) {
            console.error("Error submitting Kontakt form:", error);
            throw error;
        }
    },
};
