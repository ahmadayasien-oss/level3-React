import React from "react";
import "./edit-task.css";
import { Helmet } from "react-helmet-async";
import Header from "../../comp/Header";
import Footer from "../../comp/Footer";

import {  auth} from "../../firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";
import Titlesection from "./Titlesection";
import SubTasksection from "./SubTasksection";
import Btnsection from "./Btnsection";

const EditTask = () => {
    const [user, loading, error] = useAuthState(auth);

  
  if (loading) {
    return (
      <div>
        <header />
        <main className="load">
          <p>loading .........</p>
        </main>
        <footer />
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <p>Error :</p>
      </div>
    );
  }
if(user){
  return (
    <div>
      <Helmet>
        <title>edit task page</title>
      </Helmet>
      <Header />
      <div className="edit-task">
        {/* Title */}
      <Titlesection user={user}/>
        {/* Sub-tasks section */}
       <SubTasksection user={user}/>

        {/* Add-more BTN && Delete BTN */}
<Btnsection user={user}/>
       
      </div>

      <Footer />
    </div>
  );
  }
};

export default EditTask;
