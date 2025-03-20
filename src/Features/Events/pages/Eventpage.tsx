import { unsetMarker, useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router";
import axiosInstance from "../../../services/axios";
import {
    CalendarBlank,
    Clock,
    MapPin,
    Timer,
    Users,
} from "@phosphor-icons/react";
import { Button, Typography } from "@material-tailwind/react";
import { useContext, useState } from "react";
import UserContext from "../../../contexts/user.context";
import joinEvent from "../services/joinEvent";

const EventPage = () => {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const userData = useContext(UserContext);
    const [isUserInEvent, setIsUserInEvent] = useState(true);

    const eventQuery = useQuery({
        queryKey: ["event", eventId],
        queryFn: async () => {
            const res = await axiosInstance.get(`/events/get/${eventId}`);
            return res.data;
        },
    });
    if (eventQuery.isLoading) {
        return <div>Loading...</div>;
    }
    if (eventQuery.isError) {
        return <div>Error</div>;
    }
    const event = eventQuery.data.data;
    const handleJoinEvent = async () => {
        try {
            const response = await joinEvent(eventId)
            if (response) {
                navigate(`/home/event/feed`);
                console.log(response);
            } else {
                alert("Event join failed");
            }
        } catch (error) {
            console.error("Error joining event:", error);
        }
    };

    const handleLeave = async () => {
        try {
            const response = await axiosInstance.post(
                `/events/leave/${eventId}`
            );
            if (response.status === 200) {
                navigate(`/home/event/feed`);
                console.log(response);
            } else {
                alert("Event leave failed");
            }
        } catch (error) {
            console.error("Error leaving event:", error);
        }
    };
    return (
        <div className='p-6 bg-white rounded-lg shadow-md'>
            <div className='flex items-center justify-between mb-4'>
                <Typography
                    variant='h2'
                    color='blue-gray'
                    className='font-bold'
                >
                    {event.title}
                </Typography>
                <Typography
                    variant='small'
                    className='px-3 py-1 text-white bg-gray-800 rounded-full'
                >
                    {event.category}
                </Typography>
            </div>

            <Typography variant='paragraph' color='gray' className='mb-4'>
                {event.description}
            </Typography>

            {/* Event Details Section */}
            <div className='space-y-4'>
                <div className='flex items-center gap-4'>
                    <CalendarBlank size={32} />
                    <Typography variant='paragraph'>
                        {event.availability.date}
                    </Typography>
                </div>
                <div className='flex items-center gap-4'>
                    <Clock size={32} />
                    <Typography variant='paragraph'>
                        {event.availability.time.start} -{" "}
                        {event.availability.time.end}
                    </Typography>
                </div>
                <div className='flex items-center gap-4'>
                    <MapPin size={32} />
                    <Typography variant='paragraph'>
                        {event.location.city}, {event.location.address}
                    </Typography>
                </div>
                <div className='flex items-center gap-4'>
                    <Timer size={32} />
                    <Typography variant='paragraph'>
                        {event.volunteerHour} hours
                    </Typography>
                </div>
                <div className='flex items-center gap-4'>
                    <Users size={32} />
                    <Typography variant='paragraph'>
                        {event.attendees.length} /{" "}
                        {event.availability.capacity.totalSlots}
                    </Typography>
                </div>
            </div>

            {/* Action Button Section */}
            {event.attendees.includes(userData._id) ? (
                <Button
                    className='bg-red-500 mt-4'
                    size='lg'
                    onClick={() => handleLeave()}
                >
                    Leave Event
                </Button>
            ) : (
                <Button
                    onClick={() => handleJoinEvent(event._id)}
                    className='bg-gray-900 text-white mt-4'
                    size='lg'
                >
                    Join Event
                </Button>
            )}
        </div>
    );
};

export default EventPage;
