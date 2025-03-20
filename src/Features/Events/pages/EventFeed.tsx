import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../../services/axios";

import joinEvent from "../services/joinEvent";
import { useState, useEffect } from "react";
import { EventFeedCard } from "../components/EventFeedCard";
import { Button, Input, Option, Select } from "@material-tailwind/react";
import { useNavigate } from "react-router";

const EventFeed = () => {
    const navigate = useNavigate();
    let [events, setEvents] = useState([]);
    let [category, setCategory] = useState("Education");
    const [location, setLocation] = useState("");

    const causesQuery = useQuery({
        queryKey: ["causes"],
        queryFn: async () => {
            const res = await axiosInstance.get("/getCauses");
            let all = { name: "all", description: "all" };
            return {...res.data.data , all}
        },
    });

    const eventQuery = useQuery({
        queryKey: ["events_list"],
        queryFn: async () => {
            const res = await axiosInstance.get("/events/list");
            return res.data;
        },
    });

    useEffect(() => {
        if (eventQuery.data) {
            setEvents(eventQuery.data.data);
        }
    }, [eventQuery.data]);

    if (causesQuery.isLoading || eventQuery.isLoading) {
        return <div>Loading...</div>;
    }
    if (causesQuery.isError || eventQuery.isError) {
        return <div>Error</div>;
    }

    const causesArray = Object.keys(causesQuery.data);
    causesArray.push("all");
    const causes = causesArray.map((cause) => {
        return causesQuery.data[cause];
    });

    const handleJoinEvent = async (eventId: string) => {
        let response = await joinEvent(eventId);
        if (response) {
            navigate(`/home/event/${eventId}`);
        }
        console.log(response);
    };

    const fetchEvents = async () => {
        if(category === 'all') {
            const res = await axiosInstance.get("/events/list");
            setEvents(res.data.data);
            return;
        }
        const res = await axiosInstance.post(`/events/filter`, {
            category: category,
            location: location,
        });
        setEvents(res.data.data);
        console.log(res.data.data);
    };

    return (
        <div className='flex flex-col gap-4 p-4 w-full space-y-2'>
            <div className='flex gap-4'>
                <div className='flex  gap-4'>
                    <Select
                        value={causes[0]?.name}
                        onChange={(e) => setCategory(e)}
                        placeholder='Select a cause'
                        label="Select event category"
                    >
                        {causes.map((cause) => (
                            <Option key={cause?.name} value={cause?.name}>
                                {cause?.name}
                            </Option>
                        ))}
                    </Select>
                    <Input
                        type='text'
                        label='Search by location' 
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
                <Button onClick={fetchEvents}>Search</Button>
            </div>

            <div className='grid grid-cols-1 xl:grid-cols-3 gap-4'>
                {events.length > 0 ? (
                    events.map((event: any) => (
                        <EventFeedCard
                            key={event._id}
                            event={event}
                            handleJoinEvent={handleJoinEvent}
                        />
                    ))
                ) : (
                    <div>No events found</div>
                )}
            </div>
        </div>
    );
};

export default EventFeed;
