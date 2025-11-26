import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import './index.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import Home from "./Pages/Home.jsx";
import Sardor from "./Pages/Sardor.jsx";
import SardorDetails from "./Components/SardorDetails.jsx";

import ProtectedRoute from "./ProvideRouter/ProtectedRoute.jsx";

const router = createBrowserRouter([
{ path: "/", element: <Login /> },
{ path: "/register", element: <Register /> },
{
path: "/home",
element: ( <ProtectedRoute> <Home /> </ProtectedRoute>
),
},
{
path: "/sardor",
element: ( <ProtectedRoute> <Sardor /> </ProtectedRoute>
),
},
{
path: "/product/details/:id",
element: ( <ProtectedRoute> <SardorDetails /> </ProtectedRoute>
),
},
]);

createRoot(document.getElementById("root")).render( <StrictMode> <RouterProvider router={router} /> </StrictMode>
);
