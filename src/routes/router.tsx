import { createBrowserRouter, Navigate } from "react-router-dom";
import AllTasksPage from "../Taskmanage/page/all";

export const router = createBrowserRouter([
    {
    path: "/",
    element: <Navigate to="/welcome" replace />,
  },
  {
    path: "/welcome",
    element: <AllTasksPage />,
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
