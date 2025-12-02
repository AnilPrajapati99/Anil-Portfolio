import { NavLink, useRouteError } from "react-router-dom"

export const ErrorPage = ()=>{
    const error = useRouteError();
    console.log(error.data);
    
    return (
        <>
            <h1>{error.data}</h1>
            <NavLink to='/'>
            <button>Go Home</button>
            </NavLink>
        </>
        
    )
}