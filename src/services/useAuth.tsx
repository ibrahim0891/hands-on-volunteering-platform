import { useEffect, useState } from "react";
import axiosInstance from "./axios";

const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsloading] = useState(false);
    const [userData, setUserData] = useState<any>(null);

    useEffect(() => {
        let isMounted = true;
        const sessionVerifier = async () => {
            try {
                setIsloading(true);
                // Make a request to the server to check if the user is authenticated
                //server will check the verification token and return a response
                const response = await axiosInstance.get("/auth/session");  
                setUserData(response.data.data.user);
                if (isMounted) {
                    if (response.status === 200) {
                        setIsAuthenticated(true);
                    } else {
                        setIsAuthenticated(false);
                    }
                }
            } catch (error) {
                if (isMounted) {
                    setIsAuthenticated(false);
                }
            } finally {
                if (isMounted) {
                    setIsloading(false);
                }
            }
        };

        sessionVerifier();

        return () => {
            isMounted = false;
        };
    }, []);

    return { isAuthenticated, isLoading  , userData};
};

export default useAuth;
