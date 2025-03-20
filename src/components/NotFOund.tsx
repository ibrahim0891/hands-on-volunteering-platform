import { Typography } from "@material-tailwind/react";
import { Link } from "react-router";

const NotFound = () => {
    return (
        <div className='flex flex-col items-center justify-center h-full w-full'>
            <Typography variant="h2" className="mb-4">404 Not Found</Typography>
            <Link to={"/"}>Go back to home</Link>
        </div>
    );
};

export default NotFound;
