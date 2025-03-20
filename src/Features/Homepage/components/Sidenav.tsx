import {
    Button,
    Menu,
    MenuHandler,
    MenuItem,
    MenuList,
    Typography,
} from "@material-tailwind/react";
import {
    List,
    Bag,
    BookmarkSimple,
    Heart,
    Plus,
    UserGear,
} from "@phosphor-icons/react";
import { Link, NavLink } from "react-router";

const NavLinks = [
    { path: "/home/community-feed", icon: <Heart />, text: "Community" },
    { path: "/home/teams", icon: <UserGear />, text: "Teams" }, 
    { path: "/home/event/feed", icon: <BookmarkSimple />, text: "Events" },
];

const Sidenav = () => {
    return (
        <div className='p-8 h-screen  space-y-12 shadow-md'>
            <div className='flex items-center gap-4 '>
                <Bag size={32} />
                <Typography variant='h3'> HandsOn </Typography>
            </div>
            <Menu>
                <MenuHandler>
                    <Button
                        size='lg'
                        variant='outlined'
                        className='flex gap-3 items-center capitalize text-md'
                    >
                        <Plus size={20}></Plus> <span> Create </span>
                    </Button>
                </MenuHandler>
                <MenuList>
                    <Link to='/home/team-form'>
                        <MenuItem className='flex items-center gap-4 hover:bg-blue-gray-700 hover:text-white transition-colors duration-100 p-4 rounded-md'>
                            <List size={20}></List>
                            Team
                        </MenuItem>
                    </Link>
                    <Link to='/home/post-form'>
                        <MenuItem className='flex items-center gap-4 hover:bg-blue-gray-700 hover:text-white transition-colors duration-100 p-4 rounded-md'>
                            <BookmarkSimple size={20}></BookmarkSimple> Post
                        </MenuItem>
                    </Link>
                    <Link to='/home/event/create'>
                        <MenuItem className='flex items-center gap-4 hover:bg-blue-gray-700 hover:text-white transition-colors duration-100 p-4 rounded-md'>
                            <BookmarkSimple size={20}></BookmarkSimple>{" "}
                            <span> Event </span>
                        </MenuItem>
                    </Link>
                </MenuList>
            </Menu>

            <div className='space-y-2 text-lg'>
                {NavLinks.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-4 hover:bg-blue-gray-700 hover:text-white transition-colors duration-100 px-4 py-2 rounded-md ${
                                isActive ? "bg-blue-gray-700 text-white" : ""
                            }`
                        }
                    >
                        {item.icon} {item.text}
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default Sidenav;
