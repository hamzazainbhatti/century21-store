import { createBrowserRouter } from "react-router";
import Home from "./pages/Home.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import App from "./App.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },
      { path: "*", Component: PageNotFound },
    ],
  },
]);

export default router;
