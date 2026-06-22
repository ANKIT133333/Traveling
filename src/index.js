import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { AuthContextProvider } from "./components/context/AuthContext";


import App from "./App";
import Home from "./Pages/Home";
import Tour from "./Pages/Tour";
import TourDetails from "./Pages/TourDetails";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import SearchResultList from "./Pages/SearchResultList";
import ThankYou from "./Pages/ThanksYou";

import "bootstrap/dist/css/bootstrap.min.css";
import "remixicon/fonts/remixicon.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/tours", element: <Tour /> },
      { path: "/tour-details/:id", element: <TourDetails /> },
      { path: "/tours/search", element: <SearchResultList /> },
      { path: "/thank-you", element: <ThankYou /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthContextProvider>
      <RouterProvider router={router} />
    </AuthContextProvider>
  </React.StrictMode>
);