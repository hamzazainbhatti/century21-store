import { createBrowserRouter } from "react-router";
import Home from "./pages/Home.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import App from "./App.jsx";
import Product from "./pages/Product.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },

      { path: "/:category/:productId", Component: Product },

      // TODO: Add the Category page component.
      // { path: "/:categoryName" },

      { path: "*", Component: PageNotFound },
    ],
  },
]);

export default router;
