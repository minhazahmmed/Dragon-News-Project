import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Component/HomeLayout/Pages/Home";
import CategoryNews from "../Component/HomeLayout/Pages/CategoryNews";

const router = createBrowserRouter(
    [
        {
            path: '/',
            Component: HomeLayout,
            children: [
                {
                    path: '/',
                    Component: Home,
                    
                    
                },
                {
                    path: '/category/:id',
                    Component: CategoryNews,
                    loader : () => fetch("/news.json"),

                },
               
            ]
        },
        {
            path: '/about',
            element: <h2>This is about page</h2>
        },
        {
            path: '/career',
            element: <h2>This is career page</h2>
        },
        {
            path: '*',
            element: <h2>Error-404</h2>
        },
    ]
);
export default router;