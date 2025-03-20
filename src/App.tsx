import { useState } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router";
import Login from "./Features/Authentication/Pages/login";
import Signup from "./Features/Authentication/Pages/signup";
import VerifyOtp from "./Features/Authentication/Pages/verify-otp";
import useAuth from "./services/useAuth";
import UserContext from "./contexts/user.context";
import UserProfile from "./Features/UserProfile/pages/Profile";
import EditProfile from "./Features/UserProfile/pages/EditProfile";
import Home from "./Features/Homepage/Pages/home";
import PostForm from "./Features/Post/pages/postForm";
import { Spinner } from "@phosphor-icons/react";
import CommunityFeed from "./Features/Post/pages/community.post.feed";
import TeamForm from "./Features/Team/Pages/teamForm";
import CommunityPost from "./Features/Post/pages/community.post";
import TabbedHome from "./Features/Homepage/Pages/TabbedHome";
import NotFound from "./components/NotFOund";
import EventForm from "./Features/Events/pages/EventForm";
import EventFeed from "./Features/Events/pages/EventFeed";
import EventPage from "./Features/Events/pages/Eventpage";
import TeamPage from "./Features/Team/Pages/TeamPage";
import TeamFeed from "./Features/Team/Pages/TeamFeed";

const ProtectedRoute = ({ userData, isAuthenticated, isLoading }) => {
    return isAuthenticated ? (
        <>
            {isLoading ? (
                <div className='w-screen h-screen'>
                    <Spinner size={64} className='animate-spin'>
                        {" "}
                    </Spinner>
                </div>
            ) : (
                <UserContext.Provider value={userData}>
                    <Outlet />
                </UserContext.Provider>
            )}
        </>
    ) : (
        <Navigate to='/auth' />
    );
};

const AuthRoute = ({ isAuthenticated, isLoading }) => {
    if (isLoading)
        return (
            <div className='w-screen h-screen flex items-center justify-center'>
                <Spinner size={64} className='animate-spin'>
                    {" "}
                </Spinner>
            </div>
        );
    return isAuthenticated ? <Navigate to='/home/community-feed' /> : <Outlet />;
};

function App() {
    const { isAuthenticated, isLoading, userData } = useAuth();

    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route
                        path='/'
                        element={
                            <ProtectedRoute
                                userData={userData}
                                isAuthenticated={isAuthenticated}
                                isLoading={isLoading}
                            />
                        }
                    >
                        <Route index element={<Home/>} />
                        <Route path='/home' element={<Home />}>
                            <Route
                                path='/home/edit'
                                element={<EditProfile />}
                            />
                            <Route
                                path='/home/profile'
                                element={<UserProfile />}
                            />
                            <Route
                                path='/home/post-form'
                                element={<PostForm />}
                            />
                            <Route
                                path='/home/team-form'
                                element={<TeamForm />}
                            />
                            <Route
                                index
                                path='/home/community-feed'
                                element={<CommunityFeed />}
                            ></Route>
                            <Route
                                path='/home/posts/:id'
                                element={<CommunityPost />}
                            ></Route>

                            <Route
                                path='/home/event/create'
                                element={<EventForm />}
                            ></Route>
                            <Route
                                path='/home/event/feed'
                                element={<EventFeed />}
                            ></Route>
                            <Route
                                path='/home/event/:eventId'
                                element={<EventPage />}
                            ></Route>


                            <Route path='/home/teams' element={<TeamFeed />} />
                            <Route path='/home/team/:teamId' element={<TeamPage />} />
                            <Route path='*' element={<NotFound />}></Route>
                        </Route>
                    </Route>

                    <Route
                        path='/auth'
                        element={
                            <AuthRoute
                                isAuthenticated={isAuthenticated}
                                isLoading={isLoading}
                            />
                        }
                    >
                        <Route index element={<Login />}></Route>
                        <Route path='/auth/signup' element={<Signup />}></Route>
                        <Route
                            path='/auth/verify-email'
                            element={<VerifyOtp />}
                        ></Route>
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
