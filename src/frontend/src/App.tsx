import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/LoadingSpinner";

const HomePage = lazy(() => import("./pages/Home"));
const AddPublicationPage = lazy(() => import("./pages/AddPublication"));
const ViewPublicationsPage = lazy(() => import("./pages/ViewPublications"));
const LoginPage = lazy(() => import("./pages/Login"));

const rootRoute = createRootRoute({
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <HomePage />
    </Suspense>
  ),
});

const addRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/add",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AddPublicationPage />
    </Suspense>
  ),
});

const viewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/view",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <ViewPublicationsPage />
    </Suspense>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  addRoute,
  viewRoute,
  loginRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
