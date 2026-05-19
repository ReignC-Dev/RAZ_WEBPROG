import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./layouts/Layout";
import AboutPage from "./pages/LandingPage/AboutPage";
import ArticleListPage from "./pages/LandingPage/ArticleListPage";
import ArticlePage from "./pages/LandingPage/ArticlePage";
import HomePage from "./pages/LandingPage/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

import AuthLayout from "./layouts/AuthLayout";
import SignUpPage from "./pages/AuthPages/SignUpPage";
import SignInPage from "./pages/AuthPages/SignInPage";
import ReportsPage from "./pages/DashboardPages/ReportsPage";
import UsersPage from "./pages/DashboardPages/UsersPage";
import DashboardPage from "./pages/DashboardPages/DashboardPage";
import DashboardLayout from "./layouts/DashLayout";

const routes = [
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "articles",
        element: <ArticleListPage />,
      },
      {
        path: "articles/:name",
        element: <ArticlePage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "signin",
        element: <SignInPage />,
      },
      {
        path: "signup",
        element: <SignUpPage />,
      },
    ],
  },
  {
    path: "/signin",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <SignInPage />,
      },
    ],
  },
  {
    path: "/signup",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <SignUpPage />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "users", element: <UsersPage /> },
    ],
  },
  {
    path: "/reports",
    element: <ReportsPage />,
  },
  {
    path: "/users",
    element: <UsersPage />,
  },
];

const router = createBrowserRouter(routes);

function App() {
  return <RouterProvider router={router} />;
}

export default App;