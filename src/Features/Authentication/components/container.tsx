const Container = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <div className={className + ' flex justify-center items-center h-screen flex-col gap-5 w-2/3 m-auto'}>
            <div className='flex flex-col gap-5  m-auto'>{children}</div>
        </div>
    );
};
export default Container;
