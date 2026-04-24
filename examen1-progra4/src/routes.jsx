import {
  createRootRoute,
  createRoute,
  createRouter
} from "@tanstack/react-router";

import App from "./App";
import Home from "./pages/Home";
import CarParts from "./pages/CarParts";

const rootRoute = createRootRoute({
  component: App,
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