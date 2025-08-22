import "./App.css";
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router-dom"
import Home from "./pages/Home";
import About from "./pages/About";
import Movie from "./pages/Movie";
import {Contact, contactForm } from "./pages/Contact";
import AppLayout from "./layout/AppLayout";
import ErrorPage from "./layout/ErrorPage";
import { getMoviesApi } from "./api/MoviesApi";
import { getMoviesDetail } from "./api/MovieDetailApi";
import MovieDetail from "./ui/MovieDetail";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout/>,
      errorElement: <ErrorPage/>,
      children:[
        {
      path:"/",
      element: <Home/>
    },
    {
      path:"/About",
      element: <About/>
    },
    {
      path:"/Movie",
      element: <Movie/>,
      loader: getMoviesApi,
    },
    {
      path:"/Movie/:movieID",
      element: <MovieDetail/>,
      loader: getMoviesDetail,

    },
    {
      path:"/Contact",
      element: <Contact/>,
      action: contactForm,
    },
    //error can also be solved like following instead of errorElement but errorElement is latest

    // {
    //   path: "*",
    //   element: <ErrorPage/>
    // }

      ]
    }
    
  ])

  // previously traditional method is used like following 

  // const router = createBrowserRouter(
  //   createRoutesFromElements(
  //     <Route>
  //       <Route path= "/" element= {<Home/>} />
  //       <Route path= "/about" element= {<About/>} />
  //     </Route>
  //   )
  // )

  return <>
  <RouterProvider router={router}/>
  </>;
}

export default App;
