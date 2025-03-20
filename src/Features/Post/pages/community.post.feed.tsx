import { Card, CardBody, Typography } from "@material-tailwind/react";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../../services/axios";
import { Link } from "react-router";

const CommunityFeed = () => {
    const postQuery = useQuery({
        queryKey: ["posts"],
        queryFn: async () => {
            const response = await axiosInstance.get("/posts/get");
            return response.data;
        },
    });
    return (
        <>
            <Typography variant='h2' className="mb-8 text-center font-bold text-3xl"> Community Feed </Typography>
            {postQuery.isLoading && <p className="text-center text-gray-600"> Loading... </p>}
            {postQuery.isError && <p className="text-center text-red-500"> Error loading posts </p>}
            <div className='max-w-4xl mx-auto space-y-8'>
                {postQuery?.data?.data.map((post: any) => (
                    <Card key={post.id} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <CardBody className='space-y-6 p-6'>
                            <Typography variant='h4' className="font-semibold">
                                {post.userId.firstname + " " + post.userId.lastname}
                                <span className="text-gray-700"> is seeking help to </span>
                                {post.title}
                            </Typography>
                            <Typography variant='lead' className="text-gray-600 text-sm">
                                {new Date(post.createdAt).toLocaleDateString("en-GB")}
                            </Typography>
                            <Typography variant='paragraph' className="text-gray-800">
                                {post.description}
                            </Typography>
                            <Link 
                                to={"/home/posts/" + post._id} 
                                className="inline-block py-2 px-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                            >
                                See post
                            </Link>
                        </CardBody>
                    </Card>
                ))}
            </div>
        </>
    );
};

export default CommunityFeed;
