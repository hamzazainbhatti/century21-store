import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import Products from "./pages/Products.jsx";
import Category from "./pages/Category.jsx";
import notFound from "./pages/notFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },

      { path: "/products/", Component: Products },
      { path: "/products/:category/:productId", Component: Product },

      { path: "/products/:category", Component: Category },

      { path: "*", Component: notFound },
    ],
  },
]);

export default router;
