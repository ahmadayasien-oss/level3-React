import React, { useState } from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router";
import { updateProfile, sendEmailVerification } from "firebase/auth";
import { useAuthState } from "react-firebase-hooks/auth";
import { useEffect } from "react";

const Signup = () => {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setuserName] = useState("");

  const [hasError, sethasError] = useState(false);
  const [firebaseError, setfirebaseError] = useState("");
  const [user, loading, error] = useAuthState(auth);

  useEffect(() => {
    if (user) {
      if (user.emailVerified) {
        navigate("/");
      }
    }
  });
  const signUpBTN = (eo) => {
    eo.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        console.log(user);
        // ...
        //console.log("done");
        sendEmailVerification(auth.currentUser).then(() => {
          // Email verification sent!
          // ...
        });

        updateProfile(auth.currentUser, {
          displayName: "malak",
        })
          .then(() => {
            // Profile updated!
            navigate("/");
          })
          .catch((error) => {
            // An error occurred
            console.log("errorrr");
          });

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
        <p>Error :{error.message}</p>
      </div>
    );
  }
  if (user) {
    if (!user.emailVerified) {
      return (
       
            navigate("/")
          
      );
    }
  }
  if (!user) {
    return (
      <div>
        <Helmet>
          <title>Sign up page</title>
        </Helmet>
        <Header />
        <main>
          <form action="">
            <p>
              create new account <span>🧡</span>
            </p>

            <input
              onChange={(eo) => {
                setEmail(eo.target.value);
              }}
              required
              placeholder="E-mail"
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
              placeholder="Password"
              type="password"
            />
            <button
              onClick={(eo) => {
                signUpBTN(eo);
              }}
            >
              Signup
            </button>
            <p className="account">
              Already have an acoount <Link to="/Signin">Sign in</Link>
            </p>
            {hasError && <p>{firebaseError}</p>}
          </form>
        </main>
        <Footer />
      </div>
    );
  }
};

export default Signup;
