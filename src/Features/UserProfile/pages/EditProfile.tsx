import {
    Button,
    Card,
    CardBody,
    Input,
    Option,
    Select,
    Typography,
} from "@material-tailwind/react";
import Container from "../components/container";
import TitleBar from "../../../components/title.bar";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../../services/axios";
import { useContext, useEffect, useReducer } from "react";
import UserContext from "../../../contexts/user.context";
import { useNavigate } from "react-router";

const EditProfile = () => {
    const naviate =  useNavigate();
    const { _id } = useContext(UserContext);
    const userQuery = useQuery({
        queryKey: ["user", _id],
        queryFn: async () => {
            const res = await axiosInstance.get(`/user/get-user/${_id}`);
            return res.data;
        },
    });

    if (userQuery.isLoading) {
        return (
            <div className='w-screen h-screen flex items-center justify-center'>
                <Spinner size={64} className='animate-spin'>
                    {" "}
                </Spinner>
            </div>
        );
    }
    const userData = userQuery.data.data;
    const initialState = {
        location: {
            city: userData?.location?.city,
            address: userData?.location?.address,
        },
        causedSupport: undefined,
        skills: userData?.skills,
    };
    console.log(initialState);

    function reducer(state, action) {
        switch (action.type) {
            case "UPDATE_CITY":
                return {
                    ...state,
                    location: { ...state.location, city: action.payload },
                };
            case "UPDATE_ADDRESS":
                return {
                    ...state,
                    location: { ...state.location, address: action.payload },
                };
            case "UPDATE_SKILLS":
                return {
                    ...state,
                    skills: action.payload,
                };
            case "UPDATE_CAUSES":
                return {
                    ...state,
                    causedSupport: [state.causedSupport, action.payload],
                };
            default:
                return state;
        }
    }
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(state);
        const updateProfile = await axiosInstance.post(
            "/user/update-profile",
            state
        );
        naviate("/home/profile");
    };

    const casuesQuery = useQuery({
        queryKey: ["causes"],
        queryFn: async () => {
            const res = await axiosInstance.get("/getCauses");
            return res.data;
        },
    });
    if (casuesQuery.isLoading) {
        return <div>Loading...</div>;
    }
    if (casuesQuery.isError) {
        return <div>Error</div>;
    }
    const causesArray = Object.keys(casuesQuery.data.data);
    let causes = causesArray.map((cause) => {
        return casuesQuery.data.data[cause];
    });

    return (
        <Container className={"flex flex-col gap-6"}>
            <TitleBar backLink={"/home/profile"} title={"Edit Profile"} />
            <Card variant='filled' color=''>
                <CardBody className='space-y-6'>
                    <div className='space-y-6'>
                        <Typography variant='h4'>
                            {" "}
                            Change your information
                        </Typography>
                        <div className='space-y-4'>
                            <label> Enter your city name </label>
                            <Input
                                label='City'
                                placeholder='eg. Dhaka'
                                value={state.location.city}
                                onChange={(e) =>
                                    dispatch({
                                        type: "UPDATE_CITY",
                                        payload: e.target.value,
                                    })
                                }
                            />
                        </div>
                        <div className='space-y-4'>
                            <label> Enter your address </label>
                            <Input
                                label='Address'
                                placeholder='eg. 123 Main St'
                                value={state.location.address}
                                onChange={(e) =>
                                    dispatch({
                                        type: "UPDATE_ADDRESS",
                                        payload: e.target.value,
                                    })
                                }
                            />
                        </div>
                        <div className='space-y-4'>
                            <label> Enter your skills </label>
                            <Input
                                label='Skills'
                                placeholder='eg. React'
                                value={state.skills}
                                onChange={(e) =>
                                    dispatch({
                                        type: "UPDATE_SKILLS",
                                        payload: e.target.value,
                                    })
                                }
                            />
                        </div>
                        <div className='space-y-4'>
                            <label> Enter the causes you would support </label>
                            <Select
                                label='Select Cause'
                                onChange={(value) =>
                                    dispatch({
                                        type: "UPDATE_CAUSES",
                                        payload: value,
                                    })
                                }
                            >
                                {causes.map((cause: any) => (
                                    <Option
                                        value={cause.name}
                                        key={causes.name}
                                    >
                                        {cause.name}
                                    </Option>
                                ))}
                            </Select>
                        </div>
                    </div>
                    <Button onClick={(e) => handleSubmit(e)}>Save</Button>
                </CardBody>
            </Card>
        </Container>
    );
};
export default EditProfile;
