import { Button, Input, Typography } from "@material-tailwind/react";
import Container from "../components/container";
import { Heading } from "../components/Heading";
import Footer from "../components/Footer";
import { useReducer, useState } from "react";
import { signup } from "../services/authService";
import { useNavigate } from "react-router";

let initialData = {
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    skills: ""
};
const reducer = (
    state: typeof initialData,
    action: { type: string; field: string; value: string }
) => {
    switch (action.type) {
        case "UPDATE_FIELD":
            return { ...state, [action.field]: action.value };
        default:
            return state;
    }
};

const Signup = () => {
    const [state, dispatch] = useReducer(reducer, initialData);
    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    const handleSubmit = async () => {
        try {
            const {
                firstname,
                lastname,
                email,
                password,
                skills,
                city,
                address,
            } = state;
            let i = skills.split(",");
            let trimmedText = i.map((item) => item.trim());

            const response = await signup({
                firstname,
                lastname,
                email,
                password,
                skills: trimmedText,
                location: {
                    city,
                    address,
                },
            });
            if (response.success) {
                setTimeout(() => {
                    navigate("/auth/verify-email", {
                        state: {
                            location: { city, address },
                            ...state
                        }
                    });
                }, 1000);
            }
        } catch (error: any) {
            setMessage(error.response.data.message);
        }
    };
    const fields = [
        {
            label: "Firstname",
            name: "firstname",
            type: "text",
            placeholder: "First Name",
        },
        {
            label: "Lastname",
            name: "lastname",
            type: "text",
            placeholder: "Last Name",
        },
        {
            label: "City",
            name: "city",
            type: "text",
            placeholder: "City you live in",
        },
        {
            label: "Address",
            name: "address",
            type: "text",
            placeholder: "Enter your address",
        },
        {
            label: "Email",
            name: "email",
            type: "email",
            placeholder: "Email",
        },
        {
            label: "Password",
            name: "password",
            type: "password",
            placeholder: "Password",
        },
        {
            label: "Skills",
            name: "skills",
            type: "text",
            placeholder: "Skills",
        },
    ];
    return (
        <Container>
            <Heading pageTitle={"Signup "} />
            {fields.map((field) => {
                return (
                    <div className='flex flex-col gap-2'>
                        <Typography variant='small' className='mb-2'>
                            Your {field.label}
                        </Typography>
                        <Input
                            type={field.type}
                            name={field.name}
                            id={field.name}
                            label={field.label}
                            placeholder={field.placeholder}
                            onChange={(e) =>
                                dispatch({
                                    type: "UPDATE_FIELD",
                                    field: field.name,
                                    value: e.target.value,
                                })
                            }
                            required
                        />
                    </div>
                );
            })}
            <Button onClick={handleSubmit}>Signup</Button>
            {message && <p>{message}</p>}
            <Footer
                linkPath='/auth'
                linkText='Login'
                text='Already have account?'
            />
        </Container>
    );
};

export default Signup;
