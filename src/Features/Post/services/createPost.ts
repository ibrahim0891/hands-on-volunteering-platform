import axiosInstance from "../../../services/axios";



export const createPost = async (payload: any) => {
    const response = await axiosInstance.post("/posts/create", payload);
    return response.data;
};

