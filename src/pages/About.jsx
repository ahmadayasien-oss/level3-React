// import React, { useRef } from 'react';
import Header from '../comp/Header';
import Footer from '../comp/Footer';

import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/config';
import { useNavigate } from "react-router";
import { Link, NavLink } from "react-router-dom";
// import { useState } from "react";


const Html = () => {
  // const inputElement = useRef(null);
     const navigate = useNavigate();
      const [user, loading, error] = useAuthState(auth);
      // const [array, setarray] = useState(["html" ,"css" , "js"]);

     useEffect(() => {
    if(!user && !loading){
        navigate("/")
    }
     if(!user.emailVerified){
         navigate("/")
     }
  });
   if (loading) {
    return (
      <div>
        <header/>
        <main className="load">
          <p>loading .........</p>
        </main>
        <footer/>
      </div>
    );
  }
  if (error){
    return(
      <div>
        <p>Error :{error.message}</p>
      </div>
    )
  }
  if(user){
     if(user.emailVerified){
 return (
        <div>
              <Helmet>
                    <title>About page</title>
                  </Helmet>
   <Header/>
   
     <main >
          <p>   welcome :{user.displayName}<span>🧡</span></p> 
              {/* {array.map((item) => (
                 <div key={item}>
                  <h3 >{item}</h3>
                 </div>
              ))} */}

              {/* useRef */}
              {/* <button onClick={() => {
                inputElement.current.focus();
              }} className='delete'>click</button>
              <input ref={inputElement}
 type="text" id='a' /> */}
        </main>
    {/* </main> */}
    {!user && <main> <p className='cls'>
         please <Link style={{fontSize:"30px"}} to="/signin">sign in</Link> to continue <span>🧡</span>
         </p>
         
        </main>}
  
  <Footer/>
        </div>
    );
     }
   
  }
   
}

export default Html;
