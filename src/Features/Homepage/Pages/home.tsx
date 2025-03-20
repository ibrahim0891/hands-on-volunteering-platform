import { Outlet } from "react-router"; 
import Sidenav from "../components/Sidenav";
import TopNav from "../components/Topnav";

const Home = () => {
    return (
        <div className=' flex w-full items-start '>
            <Sidenav />
            <div className='flex flex-col w-full h-screen'>
                <TopNav />
                <div className='flex-1 h-full w-full overflow-auto p-8 pt-0  m-auto'>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Home;
