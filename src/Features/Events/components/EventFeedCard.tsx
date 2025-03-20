import {
    CalendarBlank,
    Clock,
    MapPin,
    Timer,
    Users,
} from "@phosphor-icons/react";
import { useContext } from "react";
import { Link } from "react-router-dom";
import UserContext from "../../../contexts/user.context";

export const EventFeedCard = ({ event, handleJoinEvent }) => {
    const userData = useContext(UserContext);
    return (
        <div key={event._id} className='p-6 bg-white rounded-lg shadow-md'>
            <div className='flex items-center justify-between mb-4'>
                <h2 className='text-2xl font-bold text-gray-800'>
                    {event.title}
                </h2>
                <span className='px-3 py-1 text-sm text-white bg-gray-800 rounded-full'>
                    {event.category}
                </span>
            </div>

            <p className='mb-4 text-gray-600'>{event.description}</p>

            <div className='grid grid-cols-2 gap-4 mb-4'>
                <div className='flex items-center'>
                    <CalendarBlank className='w-5 h-5 mr-2 text-gray-500' />
                    <span>
                        {new Date(event.availability?.date).toLocaleDateString()}
                    </span>
                </div>
                <div className='flex items-center'>
                    <Clock className='w-5 h-5 mr-2 text-gray-500' />
                    <span>
                        {event.availability.time.start} -{" "}
                        {event.availability.time.end}
                    </span>
                </div>
                <div className='flex items-center'>
                    <MapPin className='w-5 h-5 mr-2 text-gray-500' />
                    <span>
                        {event.location.address}, {event.location.city}
                    </span>
                </div>
                <div className='flex items-center'>
                    <Users className='w-5 h-5 mr-2 text-gray-500' />
                    <span>
                        {event.availability.capacity.totalSlots} slots available
                    </span>
                </div>
            </div>

            <div className='flex items-center justify-between pt-4 border-t'>
                <div className='flex items-center'>
                    <Timer className='w-5 h-5 mr-2 text-gray-500' />
                    <span>{event.volunteerHour} volunteer hours</span>
                </div>
                <div className='flex items-center gap-4'>
                    <Link to={`/home/event/${event._id}`}>
                        <button className='px-4 py-2 text-white bg-gray-800 rounded-lg hover:bg-gray-800'>
                            View
                        </button>
                    </Link>
                    {event.attendees.includes(userData._id) ? null : (
                        <button
                            className='px-4 py-2 text-white bg-gray-800 rounded-lg hover:bg-gray-800'
                            onClick={() => handleJoinEvent(event._id)}
                        >
                            Join Event
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
