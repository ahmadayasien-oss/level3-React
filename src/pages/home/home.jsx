import React from "react";
import Header from "../../comp/Header";
import Footer from "../../comp/Footer";

import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../firebase/config";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { sendEmailVerification } from "firebase/auth";
import "./home.css";
import { useState } from "react";
import Model from "pages/shared/model";
import { doc, setDoc } from "firebase/firestore";


const Home = () => {
  // console.log(typeof(new Date().getTime()));
  const [user, loading, error] = useAuthState(auth);
  //  console.log(user.uid);
  const sendEmail = () => {
    sendEmailVerification(auth.currentUser).then(() => {
      // Email verification sent!
      console.log("Send a user a verification email");
    });
  };
  //LEVEL 3
  const [showModel, setshowModel] = useState(false);
  const [array, setarray] = useState([]);
    const [subTask, setsubTask] = useState("");
    const [taskTitle, settaskTitle] = useState("");
        const [showLoading, setshowLoading] = useState(false);
         const [showMessage, setshowMessage] = useState(false);

const addBTN = () => {
  array.push(subTask)
  console.log(array);
  setsubTask("")
}

  function resetpasssword(eo) {
    eo.preventDefault();
    setshowModel(true);
  }

  const closeModel = (params) => {
    setshowModel(false);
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
    if (user.emailVerified) {
      return (
        <div>
          <Helmet>
            <title>Home page</title>
          </Helmet>
          <Header />
          <main className="home">
            {/* Option  filtered Data */}
            <section className="parent-of-btns mtt flex">
              <button>Oldest First</button>
              <button>Newst First</button>
              <select id="browser">
                <option value="aa">all tasks</option>
                <option value="bb">completed</option>
                <option value="cc">not completed</option>
              </select>
            </section>
            {/* Show all task */}
            <section className="all-task flex mtt">
              {/* <article className="one-task">
            <h2>New task</h2>
            <ul>
              <li>Sup task</li>
              <li>Sup task</li>

            </ul>
            <p className="time">A day ago</p>
          </article> */}
              <article className="one-task">
                <Link to="/edit-task">
                  <h2>New task</h2>
                  <ul>
                    <li>Sup task</li>
                    <li>Sup task</li>
                  </ul>
                  <p className="time">A day ago</p>
                </Link>
              </article>

              {/* <article dir="auto" className="one-task">
            <h2>تاسك جديد</h2>
            <ul>
              <li>تاسك 1</li>
              <li>تاسك 2</li>

            </ul>
            <p className="time">A day ago</p>
          </article> */}
            </section>
            {/* add new task */}
            <section className="mt add-task-btn">
              <button
                onClick={() => {
                  setshowModel(true);
                }}
              >
                Add New task <i className="fas fa-plus"></i>
              </button>
            </section>
            {showModel && (
              <Model closeModel={closeModel}>
            <div className="task-model">
              <div className="task-model-inner">
                <input value={taskTitle}
                 onChange={(eo) => {
                  settaskTitle(eo.target.value)
                }}
                 required placeholder="Add title :" type="text" />
                <div className="details-row flex">
                <input onChange={(eo) => {
                  setsubTask(eo.target.value)
                }} required placeholder="details" type="text" value={subTask} />
                <button onClick={(eo) => {
                  eo.preventDefault();
                  addBTN()
                }} className="add-btn">Add</button>
                </div>
                <ul>
                {array.map((item) => (
                  <li key={item}>{item}</li>
                )
                  
                )}
                </ul>
                {/* <ul>
                  <li>html</li>
                  <li>css</li>
                </ul>
                 */}
                <button onClick={async(eo) => {
                  eo.preventDefault();
                  setshowLoading(true)
                  // console.log("waiting");
                  const taskId = new Date().getTime();
                  await setDoc(doc(db, user.uid, `${taskId}`), {
title: taskTitle,
details: array,
id : taskId
});
// console.log("done");
setshowLoading(false)

settaskTitle("")
setarray([])
setshowModel(false)
setshowMessage(true)
setTimeout(() => {
  setshowMessage(false)
},5000)
                }} className="submit-btn">
                {/* Submit */}
                {showLoading ? <div className="my-spinner"></div> : "submit"}
                </button>
                </div>
            </div>
              </Model>
            )}
            <p style={{right:showMessage? "5vw": "-100vw"}} className="task-message">Tadk Added Successfully <i className="fa-solid fa-check-to-slot"></i></p>
          </main>
          <Footer />
        </div>
      );
    }

    if (!user.emailVerified) {
      return (
        <div>
          <Helmet>
            <title>Home page</title>
          </Helmet>
          <Header />
          <main>
            <p>
              {" "}
              welcome :{user.displayName} <span>🧡</span>
            </p>

            <p className="pro">please verify your email to continue</p>
            <button
              onClick={() => {
                sendEmail();
              }}
              className="delete"
            >
              send email
            </button>
          </main>
          <Footer />
        </div>
      );
    }
  }
  if (!user) {
    return (
      <div>
        <Header />

        <main>
          <p className="cls">
            please{" "}
            <Link style={{ fontSize: "30px" }} to="/signin">
              sign in
            </Link>{" "}
            to continue <span>🧡</span>
          </p>
        </main>

        <Footer />
      </div>
    );
  }
};

export default Home;
