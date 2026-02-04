import {

Routes,Route,
}from "react-router-dom";

import Home from './pages/home/home'
import About from "./pages/About"
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Profile from "./pages/Profile"
import Error404 from "./pages/error404"
import {useContext } from "react";
import DataContext from "./context/DataContext";




function App() {
  const {theme} = useContext(DataContext);

  return (
    <div className={`app ${theme}`}>
  
<Routes>
<Route  path = "/" element ={<Home/>} />
<Route  path = "/Signup" element ={<Signup/>} />
<Route  path = "/Signin" element ={<Signin/>} />
<Route  path = "/About" element ={<About/>} />
<Route  path = "/profile" element ={<Profile/>} />
<Route  path = "*" element ={<Error404/>} />
</Routes>
</div>

  );
}

export default App;