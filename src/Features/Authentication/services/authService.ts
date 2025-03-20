  
import axiosInstance from "../../../services/axios";
 

const login = async (email: string, password: string) => {
    const response = await axiosInstance.post("/auth/login", {
        email,
        password,
    });
    return response.data;
};
const signup = async (payload: {
    email: string;
    password: string;
    firstname: string;
    lastname: string;
    skills: string[];
    location: {
        city: string;
        address: string;
    }
}) => {
    console.log(payload);
    const response = await axiosInstance.post(`/auth/signup`, payload);
    return response.data;
};

const verifyOtp = async ({
    otp,
    ...payload
}: {
    email: string;
    otp: string;
    password: string;
    firstname: string;
    lastname: string;
}) => {
    const response = await axiosInstance.post(`/auth/verify-email`, {
        ...payload,
        otp,
    });
    return response.data;
};

export { login, signup, verifyOtp };
