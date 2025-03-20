import {
    Button,
    Card,
    Input,
    Typography,
    CardBody,
    MenuHandler,
    MenuList,
    Menu,
    MenuItem,
} from "@material-tailwind/react";
import {
    Bag,
    Bell,
    Heart,
    Plus,
    User,
    UserGear,
    List,
    Tag,
    Bookmark,
    BookmarkSimple,
    SignOut,
    UserCircle,
} from "@phosphor-icons/react";
import Sidenav from "./Sidenav";
import { useContext, useState } from "react";
import UserContext from "../../../contexts/user.context";
import { Link } from "react-router";
import axiosInstance from "../../../services/axios";

const TopNav = () => {
    const userData = useContext(UserContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const logout = () => {
        axiosInstance.post("/auth/logout").then((res) => {
            window.location.reload();
        });
    };

    return (
        <div className='flex w-full items-start flex-none'>
            <div className='w-full'>
                <div className='flex items-center justify-between p-8 gap-12'>
                     <div className="w-full">

                     </div>
                    <div className='flex items-center gap-6'>
                        <Menu
                            placement='right-end'
                            open={isMenuOpen}
                            handler={setIsMenuOpen}
                        >
                            <MenuHandler>
                                <Bell
                                    className='block hover:bg-blue-gray-100 p-2 rounded-lg'
                                    size={48}
                                />
                            </MenuHandler>
                            <MenuList className='p-4'>
                                <Typography variant='h3'>
                                    Notifications
                                </Typography>
                                <Typography variant='paragraph'>
                                    {" "}
                                    No notification{" "}
                                </Typography>
                            </MenuList>
                        </Menu>
                        <Menu>
                            <MenuHandler>
                                <User
                                    className='block hover:bg-blue-gray-100 p-2 rounded-lg'
                                    size={48}
                                />
                            </MenuHandler>
                            <MenuList>
                                <Typography variant='h3'>
                                    {userData.firstname +
                                        " " +
                                        userData.lastname}
                                </Typography>
                                <div className='space-y-2'>
                                    <Link to={"/home/profile"}>
                                        <div className='flex items-center gap-4 hover:bg-blue-gray-700 hover:text-white transition-colors duration-100 px-4 py-2 rounded-md'>
                                            <UserCircle></UserCircle> View
                                            profile{" "}
                                        </div>
                                    </Link>
                                    <div  onClick={logout} className='flex items-center gap-4 hover:bg-blue-gray-700 hover:text-white transition-colors duration-100 px-4 py-2 rounded-md'>
                                        <SignOut></SignOut> Log out
                                    </div>
                                </div>
                            </MenuList>
                        </Menu>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopNav;
