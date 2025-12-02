import { Outlet } from "react-router-dom"
import { Headers } from "../Ui/Headers"

export const AppLayout = ()=>{
    return (
        <>
            <Headers/>
                <Outlet/>
            {/* <h1>i am Headers</h1> */}
        </>
    )
}