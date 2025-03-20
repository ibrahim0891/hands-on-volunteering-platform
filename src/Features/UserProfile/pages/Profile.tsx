import { useContext } from "react";
import UserContext from "../../../contexts/user.context";
import { Button, Spinner, Typography } from "@material-tailwind/react";
import { PencilSimple } from "@phosphor-icons/react";
import { Link } from "react-router";
import Container from "../components/container";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../../services/axios";

const UserProfile = () => {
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
    console.log(userData);
    return (
        <Container>
            {userData.isLoading ? (
                <div className='w-screen h-screen flex items-center justify-center'>
                    <Spinner size={64} className='animate-spin'>
                        {" "}
                    </Spinner>
                </div>
            ) : userData.isError ? (
                <>Error</>
            ) : (
                <>
                    <div className='flex justify-between items-center mb-6'>
                        <div>
                            <Typography variant='h1'>
                                Hi! {userData?.firstname} {userData?.lastname}
                            </Typography>

                            <Typography
                                variant='paragraph'
                                className='text-gray-600 mb-6'
                            >
                                ID: {userData?._id}
                            </Typography>
                        </div>

                        <Button variant='outlined'>
                            <Link
                                to='/home/edit'
                                className='flex items-center gap-4'
                            >
                                <PencilSimple size={32}></PencilSimple>
                                <>Edit Profile</>
                            </Link>
                        </Button>
                    </div>

                    <p className='text-gray-600 mb-2'>
                        City: {userData?.location?.city}
                    </p>
                    <p className='text-gray-600 mb-6'>
                        Address: {userData?.location?.address}
                    </p>

                    <h2 className='text-2xl font-bold mb-4 text-gray-800'>
                        Personal Information
                    </h2>
                    <p className='text-gray-600 mb-2'>
                        Name: {userData?.firstname} {userData?.lastname}
                    </p>
                    <p className='text-gray-600 mb-2'>
                        Email: {userData?.email}
                    </p>

                    <h2 className='text-2xl font-bold mb-4 text-gray-800'>
                        Skills
                    </h2>
                    <div className='flex flex-wrap gap-2 mb-6'>
                        {userData?.skills?.map(
                            (value: string, index: number) => (
                                <h3
                                    key={index}
                                    className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'
                                >
                                    {value}
                                </h3>
                            )
                        )}
                    </div>

                    <div>
                        <h2 className='text-2xl font-bold mb-4 text-gray-800'>
                            Causes Supported
                        </h2>
                        <div className='mb-6'>
                            {userData?.causedSupport?.length ? (
                                userData.causedSupport.map(
                                    (cause: string, index: number) => (
                                        <p
                                            key={index}
                                            className='text-gray-600 mb-2 text-lg'
                                        >
                                            {cause}
                                        </p>
                                    )
                                )
                            ) : (
                                <p className='text-gray-500 italic'>
                                    No causes supported yet
                                </p>
                            )}
                        </div>
                        <h2 className='text-2xl font-bold mb-4 text-gray-800'>
                            Contributions
                        </h2>
                        <div className='grid grid-cols-2 md:grid-cols-3 gap-4 mb-6'>
                            <p className='text-gray-600'>
                                Events Organized:{" "}
                                <span className='font-semibold'>
                                    {userData?.contributions?.eventOrganised}
                                </span>
                            </p>
                            <p className='text-gray-600'>
                                Events Participated:{" "}
                                <span className='font-semibold'>
                                    {userData?.contributions?.eventParticipated}
                                </span>
                            </p>
                            <p className='text-gray-600'>
                                Points Earned:{" "}
                                <span className='font-semibold'>
                                    {userData?.points}
                                </span>
                            </p>
                        </div>
                    </div>
                    <h2 className='text-2xl font-bold mb-4 text-gray-800'>
                        Volunteer History
                    </h2>
                    <div className='mb-6'>
                        {userData?.volunteerHistory?.length ? (
                            userData.volunteerHistory.map(
                                (history: { eventId: any, date: string, _id: string }, index: number) => (
                                    <div
                                        key={history._id}
                                        className='bg-white rounded-lg shadow p-4 mb-4'
                                    >
                                        <h3 className='text-xl font-semibold text-gray-800 mb-2'>{history.eventId.title}</h3>
                                        <div className='grid grid-cols-2 gap-4'>
                                            <p className='text-gray-600'>
                                                <span className='font-medium'>Category:</span> {history.eventId.category}
                                            </p>
                                            <p className='text-gray-600'>
                                                <span className='font-medium'>Date:</span> {new Date(history.date).toLocaleDateString()}
                                            </p>
                                            <p className='text-gray-600'>
                                                <span className='font-medium'>Location:</span> {history.eventId.location.city}
                                            </p>
                                            <p className='text-gray-600'>
                                                <span className='font-medium'>Hours:</span> {history.eventId.volunteerHour}
                                            </p>
                                        </div>
                                    </div>
                                )
                            )
                        ) : (
                            <p className='text-gray-500 italic'>
                                No volunteer history yet
                            </p>
                        )}
                    </div>
                </>
            )}
        </Container>
    );
};
export default UserProfile;
