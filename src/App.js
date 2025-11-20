import {createBrowserRouter, createRoutesFromElements, RouterProvider,Route} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Items from "./pages/Items"
import Navbar from "./components/Navbar";
import ItemDetails from "./pages/ItemDetails";
import ErrorPage from "./pages/ErrorPage";

function App() {

  //const routes=createRoutesFromElements(
  //   <>
  //   <Route path="/" element={<Home />}></Route>
  //   <Route path="/about" element={<About />}></Route>
  //   <Route path="/items" element={<Items />}></Route>

  //   </>
  // )
  // const router=createBrowserRouter(routes)

  const router=createBrowserRouter([
    {path:"/", element:<Navbar/>,errorElement:<ErrorPage/> ,children:[
      { path: "", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "items", children:[
        {path:"",element:<Items/>},
        {path:":item_id",element:<ItemDetails />}
      ] }
    

    ]}
    
  ]
  )


  return <>
  <RouterProvider router={router}></RouterProvider>
  </>;
}

export default App;
