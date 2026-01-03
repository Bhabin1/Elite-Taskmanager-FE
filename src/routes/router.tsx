import { createBrowserRouter, Navigate } from "react-router-dom";
import All from "../modules/pages/All";

export const router = createBrowserRouter([
    {
    path: "/",
    element: <Navigate to="/welcome" replace />,
  },
  {
    path: "/welcome",
    element: <All />,
  },
    // {
    //   path: "/",
    //   element: <Home />,
    // },
    // {
    //   path: "/about",
    //   element: <About />,
    // },
    // {
    //   path: "/contact",
    //   element: <Contact />,
    // },
  ]);   
