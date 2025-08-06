import axiosInstance from "@utils/axiosInstance";

export const contactsService = {
    submit: async (formData: FormData): Promise<any> => {
        try {
            const response = await axiosInstance.post("/contacts/submit", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            return response.data;
        } catch (error) {
            console.error("Error submitting contact form:", error);
            throw error;
        }
    },
};
