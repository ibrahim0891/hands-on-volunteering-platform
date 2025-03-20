import { Typography } from "@material-tailwind/react";
import { CaretLeft } from "@phosphor-icons/react";
import { Link } from "react-router";

function TitleBar({ title, backLink }) {
    return (
        <div className='flex items-center gap-2'>
            <Link to={backLink} className=" mr-6">
                <CaretLeft size={32}> </CaretLeft>
            </Link>
            <Typography variant='h3' className=''>
                {title}
            </Typography>
        </div>
    );
}
export default TitleBar;
