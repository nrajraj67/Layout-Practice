import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Body from "../Pages/Body";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import SignIn from "../Pages/SignIn";
import { lazy } from "react";



const Load=lazy(() => import('./Pages/SignIn'));

const routes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,        // default page
        element: <Body />,
      },
      {
        path: "about",      
        element: <About />,
      },
      {
        path: "contact",   
        element: <Contact />,
      },
      {
        path: "signin",
        element: <SignIn />,  
      },
      {
        path: "*",
        element: <div>404 Not Found</div>,
      },
    ],
  },
]);

export default routes;
