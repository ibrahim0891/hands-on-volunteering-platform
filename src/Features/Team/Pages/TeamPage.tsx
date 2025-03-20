import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import axiosInstance from "../../../services/axios";
import { Tabs, TabsHeader, TabsBody, Tab, TabPanel, Card, CardBody, CardHeader, Button } from "@material-tailwind/react";

const TeamPage = () => {
    const { teamId } = useParams();

    const teamQuery = useQuery({
        queryKey: ["team", teamId],
        queryFn: async () => {
            const response = await axiosInstance.get("/team/get-team/" + teamId);
            return response.data;
        },
    }); 

    if (teamQuery.isLoading) {
        return <div>Loading...</div>;
    }
    if (teamQuery.isError) {
        return <div>Error</div>;
    }
    if (!teamQuery.data) {
        return <div>No data available</div>;
    }

    const teamData = teamQuery.data.data;

    const data = [
        { label: "Dashboard", value: "dashboard" },
        { label: "Events", value: "events" },
        { label: "Posts", value: "posts" },
    ];

    return (
        <div className="container mx-auto px-4 py-8">
            <Card className="mb-8">
                <CardHeader variant="gradient" color="" floated={false} className="p-6">
                    <h2 className="text-2xl font-bold text-black">{teamData.name}</h2>
                </CardHeader>
                <CardBody>
                    <p className="text-gray-700">{teamData.description}</p>
                    <p className="text-sm text-gray-500 mt-2">Location: {teamData.teamLocation}</p>
                    <p className="text-sm text-gray-500">Members: {teamData.dashboard.teamMembers}</p>
                </CardBody>
            </Card>

            <Tabs value="dashboard">
                <TabsHeader>
                    {data.map(({ label, value }) => (
                        <Tab key={value} value={value}>
                            {label}
                        </Tab>
                    ))}
                </TabsHeader>
                <TabsBody>
                    <TabPanel value="dashboard">
                        <Card>
                            <CardBody>
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-semibold">Team Dashboard</h3>
                                    <div className="space-x-4">
                                        <Button color="blue">Add Member</Button>
                                        <Button color="green">Invite Member</Button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                    <Card>
                                        <CardBody>
                                            <h4>Total Members</h4>
                                            <p className="text-2xl font-bold">{teamData.dashboard.teamMembers}</p>
                                        </CardBody>
                                    </Card>
                                    <Card>
                                        <CardBody>
                                            <h4>Total Events</h4>
                                            <p className="text-2xl font-bold">{teamData.dashboard.totalEvents}</p>
                                        </CardBody>
                                    </Card>
                                    <Card>
                                        <CardBody>
                                            <h4>Achievements</h4>
                                            <p className="text-2xl font-bold">{teamData.dashboard.achievements.length}</p>
                                        </CardBody>
                                    </Card>
                                </div>
                                <div className="space-y-4">
                                    <h3 className="text-xl font-semibold">Team Members</h3>
                                    {teamData.members.map((member) => (
                                        <div key={member._id} className="flex items-center space-x-4 p-4 border rounded-lg">
                                            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                                                <span className="text-gray-500 text-xl">
                                                    {member.firstname[0]}
                                                </span>
                                            </div>
                                            <div>
                                                <a href={`/profile/${member._id}`} className="text-blue-600 hover:text-blue-800 font-medium">
                                                    {member.firstname} {member.lastname}
                                                </a>
                                                <p className="text-gray-600 text-sm">{member.email}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </TabPanel>
                    <TabPanel value="events">
                        <Card>
                            <CardBody>
                                {teamData.events.length === 0 ? (
                                    <p>No events found</p>
                                ) : (
                                    <div>Events list here</div>
                                )}
                            </CardBody>
                        </Card>
                    </TabPanel>
                    <TabPanel value="posts">
                        <Card>
                            <CardBody>
                                {teamData.posts.length === 0 ? (
                                    <p>No posts found</p>
                                ) : (
                                    <div>Posts list here</div>
                                )}
                            </CardBody>
                        </Card>
                    </TabPanel>
                </TabsBody>
            </Tabs>
        </div>
    );
};

export default TeamPage;