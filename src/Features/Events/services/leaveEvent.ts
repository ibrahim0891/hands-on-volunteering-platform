


const leaveEvent = async (userId  , eventId ) => {
    try {
        const response = await axiosInstance.post(`/events/leave/${eventId}`);
        return response.data;
    } catch (error) {
        console.error(error);
    }

  
}

export default leaveEvent;
