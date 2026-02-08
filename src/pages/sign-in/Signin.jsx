import { useState } from "react";
import React from "react";
import Header from "../../comp/Header";
import Footer from "../../comp/Footer";
import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
import {
  getAuth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../../firebase/config";
import { useNavigate } from "react-router";

import "./signin.css";
const Signin = () => {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hasError, sethasError] = useState(false);
  const [firebaseError, setfirebaseError] = useState("");
  const [showSendEmail, setshowSendEmail] = useState(false);
  
  const [userName, setuserName] = useState("");
  const [resetPass, setresetPass] = useState("");
  

  const signInBTN = (eo) => {
    eo.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        console.log(user);
        // ...
        console.log("doneeeeeeeeee");
        navigate("/");
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorMessage);
        sethasError(true);
        switch (errorCode) {
          case "auth/invalid-email":
            setfirebaseError("wrong email");
            break;
          case "auth/user-not found":
            setfirebaseError("wrong email");
            break;
          case "auth/missing-password":
            setfirebaseError("Missing Password");
            break;
          case "auth/invalid-credential":
            setfirebaseError("wrong email or Password");
            break;
          case "auth/too-many-requests":
            setfirebaseError("Too many request , please try again later");
            break;
          default:
            setfirebaseError("please check your email and password");
            break;
        }
      });
  };
  //LEVEL 3
  const [showModel, setshowModel] = useState(true);
  const resetpasssword = (eo) => {
    eo.preventDefault();
    setshowModel(true)

    sendPasswordResetEmail(auth, resetPass)
      .then(() => {
        // Password reset email sent!
        setshowSendEmail(true);
        console.log("reset password");
      })
      .catch((error) => {
        const errorCode = error.code;
        // const errorMessage = error.message;
        console.log(errorCode);
      });
  };
  return (
    <div>
      {" "}
      <Helmet>
        <title>Sign in page</title>
      </Helmet>
      <Header />
      <main>
       {showModel &&  <div className="parent-of-model"><form className={`model`}>
          <div
            onClick={() => {
              setshowModel(false);
            }}
            className="close"
          >
            X
          </div>
          <input
            onChange={(eo) => {
              setresetPass(eo.target.value);
            }}
            required
            placeholder="Email :"
            type="email"
          />
          <button
            onClick={(eo) => {
              resetpasssword(eo);
            }}
            className="deleted"
          >
            reset password
          </button>
          {showSendEmail && (
            <p className="check-email">pleace check yiur email to reset</p>
          )}
        </form></div>}
        <form action="">
          {}
          <input
            onChange={(eo) => {
              setEmail(eo.target.value);
            }}
            required
            type="email"
          />
          <input
            onChange={(eo) => {
              setuserName(eo.target.value);
            }}
            required
            placeholder="User Name"
            type="text"
          />
          <input
            onChange={(eo) => {
              setPassword(eo.target.value);
            }}
            required
            type="password"
          />
          <button
            className="sig"
            onClick={(eo) => {
              signInBTN(eo);
            }}
          >
            Signin
          </button>
          <p className="account">
            Do not have account <Link to="/Signup">Sign up</Link>
          </p>
          <p
            onClick={() => {
              setshowModel("show-forget-pass");
            }}
            className="forget-pass"
          >
            reset password
          </p>
          {hasError && <p>{firebaseError}</p>}
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Signin;
