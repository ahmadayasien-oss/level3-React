import React from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";

import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/config';
import { useNavigate } from "react-router-dom";
import Moment from 'react-moment';
import {  deleteUser } from "firebase/auth";

const Profile = () => {
   const [user, loading, error] = useAuthState(auth);
   const navigate = useNavigate();
      
  
       useEffect(() => {
      if(!user && !loading){
          navigate("/")
      }
    });
 const deleteBTN = () => {
           deleteUser(user).then(() => {
  // User deleted.
  console.log("user deleted");
}).catch((error) => {
  // An error ocurred
  console.log(error.massege);
});
       }
     if (loading) {
    return (
      <div>
        <Header/>
        <main className="load">
          <p>loading .........</p>
        </main>
        <Footer/>
      </div>
    );
  }

   if (error) {
    return (
      <div>
        <p>Error: {error.message}</p>
      </div>
    );
  }
  if (user) {
     return (
    <div>
       <Helmet>
                    <title>profile page</title>
                  </Helmet>
      <Header />
      {/* <Maincontent NamePage="JAVA SCRIPT" designer="ahmad" /> */}
      <main className="profile">
        <h6 className="pro">Email:{user.email}</h6>
        <h6 className="pro">UserName:{user.displayName}</h6>
        <h6 className="pro">Last Sign-in :<Moment className="pro" fromNow date={user.metadata.lastSignInTime}/></h6>
        <h6 className="pro">Account Created: <Moment className="pro" ago fromNow date={user.metadata.creationTime}/>  </h6>
        <button onClick={() => {
      deleteBTN();
         
        }} className="delete">Delete account</button>
        
      </main>
      <Footer />
    </div>
  );
  }
 
};

export default Profile;
