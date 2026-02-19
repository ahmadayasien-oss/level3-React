import {

Routes,Route,
}from "react-router-dom";

import Home from './pages/home/home'
import About from "./pages/About"
import EditTask from "./pages/edit-task/Edit-task.jsx"
import Signup from "./pages/Signup";
import Signin from "./pages/sign-in/Signin";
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
<Route path="/edit-task/:stringId" element={<EditTask/>} />
<Route  path = "/About" element ={<About/>} />
<Route  path = "/profile" element ={<Profile/>} />
<Route  path = "*" element ={<Error404/>} />
</Routes>
</div>

  );
}

export default App;