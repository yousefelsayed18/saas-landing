import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import Product from "./Components/Product/Product";
import Pages from "./Components/Pages/Pages";
import Integrations from "./Components/Integrations/Integrations";
import Blog from "./Components/Blog/Blog";
import Pricing from "./Components/Pricing/Pricing";
import Home from "./Components/Home/Home";
import ThemesContextProvider from "./ThemesContext/ThemesContext";
import "./ChartConfig/ChartConfig.jsx";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Chart from "./Chart/Chart";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
  let x = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "product", element: <Product /> },
        { path: "pages", element: <Pages /> },
        { path: "integrations", element: <Integrations /> },
        { path: "blog", element: <Blog /> },
        { path: "pricing", element: <Pricing /> },
      ],
    },
  ]);
  let query = new QueryClient();
  return (
    <>
      <QueryClientProvider client={query}>
        <ThemesContextProvider>
          <RouterProvider router={x}></RouterProvider>
        </ThemesContextProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
