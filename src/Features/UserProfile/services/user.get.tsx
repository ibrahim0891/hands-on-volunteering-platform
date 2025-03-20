const const { _id } = useContext(UserContext);
    const userQuery = useQuery({
        queryKey: ["user", _id],
        queryFn: async () => {
            const res = await axiosInstance
                .get(`/user/get-user/${_id}`)  
            return res.data;
        },
    });

    if (userQuery.isLoading){
        return (
            <div className='w-screen h-screen flex items-center justify-center'>
                <Spinner size={64} className='animate-spin'>
                    {" "}
                </Spinner>
            </div>
        );
    }
    const userData = userQuery.data.data