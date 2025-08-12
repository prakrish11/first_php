import Login from "../pages/login/login";
import Register from "../pages/register/register";
import {createBrowserRouter, RouterProvider} from "react-router";
import { Toaster } from "react-hot-toast";
import Home from "../pages/home/home"; 

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/home",
      element: <Home />,
    },
    {
      path: "*",
      element: <span>404 Not Found</span>,
    },
  ]);

  return (
    <>
    <Toaster/>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
