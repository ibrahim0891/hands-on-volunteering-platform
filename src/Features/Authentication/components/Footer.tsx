import { Link } from "react-router";

const Footer = ({
    text,
    linkPath,
    linkText,
}: {
    text: string;
    linkPath: string;
    linkText: string;
}) => {
    return (
        <div className=' flex items-center justify-center gap-2 mt-6'>
            {text}
            <Link className="underline text-gray-800" to={linkPath}>{linkText}</Link>
        </div>
    );
};

export default Footer;
