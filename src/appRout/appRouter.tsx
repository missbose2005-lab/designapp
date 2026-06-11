import React from "react";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Layout from "../rootLayout/layout";
import Home from "../components/home/home";
import BlogPage from "../components/blogPage/blogPage";

const RouterOfApp:React.FC=()=>{

    const router = createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[
                {index:true,element:<Home/>},
                {path:"/blog",element:<BlogPage/>},
            ]
        }
    ])
    return(
        <>
            <RouterProvider router={router} />
        </>
    )
}

export default RouterOfApp;