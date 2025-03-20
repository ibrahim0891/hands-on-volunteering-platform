import { Heading } from "./../components/Heading";
import { Button, Input } from "@material-tailwind/react";
import Container from "../components/container";
import { useNavigate } from "react-router";
import Footer from "../components/Footer";
import { useState } from "react";
import { login } from "../services/authService";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage ] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            const response = await login(email, password);
            console.log(response);
            if (response.success) {
                window.location.href = "/"; //for fresh reload
            } else {
                setMessage(response.data.data.message);
                console.log(response.data.message); 
            }
        } catch (error) {
            setMessage(error.response.data.message);
        }
    };

    return (
        <Container>
            <Heading pageTitle={"Log in "} />
            <Input
                type='text'
                name='email'
                label='Email'
                id='email'
                placeholder='Email'
                onChange={(e) => setEmail(e.target.value)}
            />
            <Input
                type='password'
                name='password'
                id='password'
                label='Password'
                placeholder='Password'
                onChange={(e) => setPassword(e.target.value)}
            />
            <Button onClick={handleLogin}>Login</Button>
            <Footer
                linkPath='/auth/signup'
                linkText='Sign Up'
                text="Don't have account?"
            ></Footer>

            {message ? <p className='py-4'>{message}</p> : null}
        </Container>
    );
};

export default Login;
