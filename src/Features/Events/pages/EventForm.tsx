import { Card, Input, Option, Select, Typography } from "@material-tailwind/react";
import { useQuery } from "@tanstack/react-query";
import { useReducer, useState } from "react";
import axiosInstance from "../../../services/axios";
import { useNavigate } from "react-router";

const EventForm = () => {
    const initialState = {
        title: "",
        description: "",
        date: "",
        time: "",
        category: "",
        location: {
            city: "",
            address: "",
        },
        volunteerHour: 0,
        availability: {
            date: "",
            capacity: {
                totalSlots: 0,
            },
        },
    };

    const reducer = (state, action) => {
        switch (action.type) {
            case "UPDATE_FIELD":
                return {
                    ...state,
                    [action.field]: action.value,
                };
            case "UPDATE_LOCATION":
                return {
                    ...state,
                    location: {
                        ...state.location,
                        [action.field]: action.value,
                    },
                };
            case "UPDATE_AVAILABILITY_DATE":
                return {
                    ...state,
                    availability: {
                        ...state.availability,
                        date: action.value
                    },
                };
            case "UPDATE_AVAILABILITY_CAPACITY":
                return {
                    ...state,
                    availability: {
                        ...state.availability,
                        capacity: action.value
                    },
                };
            case "UPDATE_CATEGORY":
                return {
                    ...state,
                    category: action.payload,
                };
            default:
                return state;
        }
    };

    const [state, dispatch] = useReducer(reducer, initialState);
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle form submission 
        const eventData = {
            ...state,
            time: startTime , 
            availability: {
                ...state.availability,
                time: {
                    start: startTime,
                    end: endTime
                }
            }
        }

        const repsonse = await axiosInstance.post("/events/create", eventData);
        repsonse.status == 200 && navigate("/events/feed");
    };
    const formFields = [
        {
            label: "Title",
            type: "text",
            value: state.title,
            action: { type: "UPDATE_FIELD", field: "title" },
        },
        {
            label: "Description",
            type: "textarea",
            value: state.description,
            action: { type: "UPDATE_FIELD", field: "description" },
        },
        {
            label: "City",
            type: "text",
            value: state.location.city,
            action: { type: "UPDATE_LOCATION", field: "city" },
        },
        {
            label: "Address",
            type: "text",
            value: state.location.address,
            action: { type: "UPDATE_LOCATION", field: "address" },
        },
        {
            label: "Volunteer Hours",
            type: "number",
            value: state.volunteerHour,
            action: { type: "UPDATE_FIELD", field: "volunteerHour" },
            min: "0",
        },
    ];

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
        <>
            <Card className='max-w-2xl mx-auto p-8'>
                <Typography variant='h2'> Create new event </Typography>
                <form onSubmit={handleSubmit} className='space-y-4'>
                    {formFields.map((field, index) => (
                        <div key={index}>
                            <label className='block mb-2'>{field.label}</label>
                            {field.type === "textarea" ? (
                                <textarea
                                    value={field.value}
                                    onChange={(e) =>
                                        dispatch({
                                            ...field.action,
                                            value: e.target.value,
                                        })
                                    }
                                    className='w-full p-2 border rounded'
                                    required
                                />
                            ) : (
                                <Input
                                    type={field.type}
                                    value={field.value}
                                    onChange={(e) =>
                                        dispatch({
                                            ...field.action,
                                            value:
                                                field.type === "number"
                                                    ? parseInt(e.target.value)
                                                    : e.target.value,
                                        })
                                    }
                                    className='w-full p-2 border rounded'
                                    min={field.min}
                                    required
                                />
                            )}
                        </div>
                    ))}

                    <div>
                        <label className='block mb-2'>Event Date</label>
                        <Input
                            type='date'
                            value={state.availability.date}
                            onChange={(e) =>
                                dispatch({
                                    type: "UPDATE_AVAILABILITY_DATE",
                                    value: e.target.value,
                                })
                            }
                            className='w-full p-2 border rounded'
                            required
                        />
                    </div>

                    <div className='space-y-4'>
                        <label> Select Categories </label>
                        <Select
                            value={state.category}
                            label='Select Category'
                            onChange={(value) =>
                                dispatch({
                                    type: "UPDATE_CATEGORY",
                                    payload: value,
                                })
                            }
                        >
                            {causes.map((cause: any) => (
                                <Option value={cause.name} key={cause.name}>
                                    {cause.name}
                                </Option>
                            ))}
                        </Select>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block mb-2'>Start Time</label>
                            <Input
                                type='time'
                                value={startTime}
                                onChange={(e) => {
                                    const timeStr = e.target.value
                                    const [hours, minutes] = timeStr.split(':')
                                    const time = new Date()
                                    time.setHours(parseInt(hours))
                                    time.setMinutes(parseInt(minutes))
                                    const formattedTime = time.toLocaleTimeString('en-US', {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hour12: false
                                    })
                                    setStartTime(formattedTime)
                                    dispatch({
                                        type: "UPDATE_AVAILABILITY_START_TIME",
                                        value: formattedTime
                                    })
                                }}
                                className='w-full p-2 border rounded'
                                required
                            />
                        </div>
                        <div>
                            <label className='block mb-2'>End Time</label>
                            <Input
                                type='time'
                                value={endTime}
                                onChange={(e) => {
                                    const timeStr = e.target.value
                                    const [hours, minutes] = timeStr.split(':')
                                    const time = new Date()
                                    time.setHours(parseInt(hours))
                                    time.setMinutes(parseInt(minutes))
                                    const formattedTime = time.toLocaleTimeString('en-US', {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        hour12: false
                                    })
                                    setEndTime(formattedTime)
                                    dispatch({
                                        type: "UPDATE_AVAILABILITY_END_TIME",
                                        value: formattedTime
                                    })
                                }}
                                className='w-full p-2 border rounded'
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className='block mb-2'>Total Slots</label>
                        <Input
                            type='number'
                            value={state.availability.capacity.totalSlots}
                            onChange={(e) =>
                                dispatch({
                                    type: "UPDATE_AVAILABILITY_CAPACITY",
                                    value: {
                                        totalSlots: parseInt(e.target.value),
                                    },
                                })
                            }
                            className='w-full p-2 border rounded'
                            min='0'
                            required
                        />
                    </div>

                    <button
                        type='submit'
                        className='w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600'
                    >
                        Create Event
                    </button>
                </form>
            </Card>
        </>
    );
};

export default EventForm;