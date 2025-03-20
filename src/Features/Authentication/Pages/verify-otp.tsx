import { Button, Input, Typography } from "@material-tailwind/react";
import Container from "../components/container";
import Footer from "../components/Footer";
import { LockKey, Option } from "@phosphor-icons/react";
import { useLocation, useNavigate } from "react-router";
import { useState } from "react";
import { login, verifyOtp } from "../services/authService";

const VerifyOtp = () => {
    const [otp, setOtp] = useState("");
    const { state } = useLocation();
    const navigate = useNavigate();

    const includeOtpWithPayload = { ...state, otp };
    console.log(state);

    const handleVerify = async () => {
        const response = await verifyOtp(includeOtpWithPayload)   
        console.log(response.data);
        if (response.success ) {  
            async function loginUser() {
                const response = await login(state.email, state.password);
                if (response.success) {
                    window.location.href = "/";
                }
            }
            loginUser();
        } else if (response.statusCode === 401) {
            alert("OTP verification failed");
        }
    };

    return (
        <Container className={"text-center"}>
            <LockKey weight='fill' size={48} className='block m-auto'></LockKey>
            <Typography variant='h2'>Verify OTP</Typography>
            <Input
                type='number'
                name='otp'
                id='otp'
                placeholder='OTP'
                onChange={(e) => setOtp(e.target.value)}
            ></Input>
            <Button onClick={handleVerify} type='submit'>
                Verify OTP
            </Button>
            <Footer
                linkPath='/terms'
                text=''
                linkText='Terms of Service'
            ></Footer>
        </Container>
    );
};

export default VerifyOtp;
