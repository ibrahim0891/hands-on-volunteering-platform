import axiosInstance from "../../../services/axios";



const joinEvent = async (eventId: string) => {
    const response = await axiosInstance.post(`/events/join`, {
        eventId: eventId,
    });
    return response.data;
};

export default joinEvent;
