import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../../services/axios";
import { Button, Typography, Card, CardBody, CardFooter } from "@material-tailwind/react";
import { useContext } from "react";
import UserContext from "../../../contexts/user.context";
import { Link } from "react-router";

const TeamFeed = () => {
    const userData = useContext(UserContext);
    const teamQuery = useQuery({
        queryKey: ["team", "public"],
        queryFn: async () => {
            const response = await axiosInstance.get("/team/get/teams");
            return response.data;
        },
    });

    console.log(teamQuery.data);

    const handleJoinTeam = async (teamId: string) => {
        const response = await axiosInstance.post("/team/join/" + teamId, {
            userId: userData?._id,
        });
        teamQuery.refetch();
    };

    if (teamQuery.isLoading) {
        return <div>Loading...</div>;
    }
    if (teamQuery.isError) {
        return <div>Error</div>;
    }

    return (
        <div className="container mx-auto px-4">
            <Typography variant="h1" className="text-3xl font-bold text-center my-8">
                Available Teams
            </Typography>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {teamQuery.data.data?.map((team: any) => (
                    <Card key={team._id} className="mt-6">
                        <CardBody>
                            <Typography variant="h2" color="blue-gray" className="mb-2">
                                {team.name}
                            </Typography>
                            <Typography variant="paragraph" className="mb-4">
                                {team.description}
                            </Typography>
                            <div className='flex justify-between items-center text-sm text-gray-500'>
                                <span className='flex items-center gap-1'>
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        fill='none'
                                        viewBox='0 0 24 24'
                                        strokeWidth={1.5}
                                        stroke='currentColor'
                                        className='w-4 h-4'
                                    >
                                        <path
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                            d='M15 10.5a3 3 0 11-6 0 3 3 0 016 0z'
                                        />
                                        <path
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                            d='M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z'
                                        />
                                    </svg>
                                    {team.teamLocation}
                                </span>
                                <span className='flex items-center gap-1'>
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        fill='none'
                                        viewBox='0 0 24 24'
                                        strokeWidth={1.5}
                                        stroke='currentColor'
                                        className='w-4 h-4'
                                    >
                                        <path
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                            d='M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z'
                                        />
                                    </svg>
                                    {team.dashboard.teamMembers} Members
                                </span>
                            </div>
                            <div className='mt-4'>
                                <span className='bg-blue-100 text-blue-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full'>
                                    {team.membershipType}
                                </span>
                            </div>
                        </CardBody>
                        <CardFooter className="pt-0">
                            {team.members.includes(userData?._id) ? (
                                <Link to={`/home/team/${team._id}`}>
                                    <Button
                                        variant="outlined"
                                        fullWidth
                                        placeholder=""
                                        onPointerEnterCapture={() => {}}
                                        onPointerLeaveCapture={() => {}}
                                    >
                                        Visit team
                                    </Button>
                                </Link>
                            ) : (
                                <Button
                                    variant="gradient"
                                    color="blue"
                                    fullWidth
                                    placeholder=""
                                    onPointerEnterCapture={() => {}}
                                    onPointerLeaveCapture={() => {}}
                                    onClick={() => handleJoinTeam(team._id)}
                                >
                                    Join Team
                                </Button>
                            )}
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default TeamFeed;