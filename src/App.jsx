import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./pages/home";
import { About } from "./pages/about";
import { Contact } from "./pages/contact";
import { Country } from "./pages/country";
import { AppLayout } from "./components/Layout/AppLayout";
import { ErrorPage } from "./pages/errorPage";
import CountryDetails from "./components/UI/CountryDetails";

const router = createBrowserRouter([
  {
    //  create layout to keep Navbar and Footer same for all page .
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,

    //  all other  pages rotues
    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "about",
        element: <About />,
      },

      {
        path: "contact",
        element: <Contact />,
      },

      {
        path: "country",
        element: <Country />,
      },

      // dynamic routing
      {
        path: "country/:id",
        element: <CountryDetails />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
