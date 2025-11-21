import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Component/HomeLayout/Pages/Home";
import CategoryNews from "../Component/HomeLayout/Pages/CategoryNews";
import Login from "../Component/HomeLayout/Pages/Login";
import Register from "../Component/HomeLayout/Pages/Register";
import AuthLayout from "../Layout/AuthLayout";
import Navbar from "../Component/Navbar";
import NewsDetails from "../Component/HomeLayout/Pages/NewsDetails";
import PrivateRoute from "../provider/PrivateRoute";
import Loading from "../Component/HomeLayout/Pages/Loading";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/category/:id",
        Component: CategoryNews,
        loader: () => fetch("/news.json"),
         hydrateFallbackElement : <Loading/>
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/register",
        Component: Register,
      },
    ],
  },
  {
    path: "/news-details/:id",
    element: (
      <PrivateRoute>
        <NewsDetails> </NewsDetails>
      </PrivateRoute>
    ),
    loader: () => fetch("/news.json"),
    hydrateFallbackElement : <Loading/>
  },
  {
    path: "/about",
    element: <h2>This is about page</h2>,
  },
  {
    path: "/career",
    element: <h2>This is career page</h2>,
  },
  {
    path: "*",
    element: <h2>Error-404</h2>,
  },
]);
export default router;
