import axiosInstance from "@utils/axiosInstance";

export const verifyPassword = async (password: string) => {
    const response = await axiosInstance.post("/login", { password });
    return response.data as { success: boolean; message?: string };
};
