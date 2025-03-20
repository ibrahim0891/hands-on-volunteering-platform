

const Container = ({children ,  className}) => {
    return (
        <>
        <div className={
            'p-5 ' + className
        }>
            {children}
        </div>
        </>
    )
  
}

export default Container ;