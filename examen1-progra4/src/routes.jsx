import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";


import Navbar from "./Components/Nabvar";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import CarParts from "./Components/CarParts";


const rootRoute = createRootRoute({
  component: function RootLayout() {
    return (
      <>
        <Navbar />

        <div>
          <Outlet />
        </div>

        <Footer />
      </>
    );
  },
});


const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});


const carPartsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/carparts",
  component: CarParts,
});


const routeTree = rootRoute.addChildren([
  homeRoute,
  carPartsRoute,
]);


export const router = createRouter({
  routeTree,
});