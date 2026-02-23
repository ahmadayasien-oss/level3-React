import React, { useState } from "react";
import "./edit-task.css";
import { Helmet } from "react-helmet-async";
import Header from "../../comp/Header";
import Footer from "../../comp/Footer";

import { auth } from "../../firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";
import Titlesection from "./Titlesection";
import SubTasksection from "./SubTasksection";
import Btnsection from "./Btnsection";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../../firebase/config";
import { arrayRemove, deleteDoc, doc, updateDoc } from "firebase/firestore";
const EditTask = () => {
  const [user, loading, error] = useAuthState(auth);
  let { stringId } = useParams();
  ////////
  // 1-title function
  const TitleInput = async (eo) => {
    await updateDoc(doc(db, user.uid, stringId), {
      title: eo.target.value,
    });
  };
  ////////
  // 2-sub task function
  const completecheckbox = async (eo) => {
    if (eo.target.checked) {
      await updateDoc(doc(db, user.uid, stringId), {
        complete: true,
      });
    } else {
      await updateDoc(doc(db, user.uid, stringId), {
        complete: false,
      });
    }
  };
  const trachicon = async (item) => {
    await updateDoc(doc(db, user.uid, stringId), {
      details: arrayRemove(item),
    });
  };

  ////////
  // 3-button function
  const navigate = useNavigate();
  const [showData, setshowData] = useState(false);
  const deleteBtn = async(eo) => {
    setshowData(true)
    await deleteDoc(doc(db, user.uid, stringId));
navigate("/" , {replace : true});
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
        <p>Error :</p>
      </div>
    );
  }
  if (user) {
    return (
      <div>
        <Helmet>
          <title>edit task page</title>
        </Helmet>
        <Header />
       {showData ? <main>loading </main>:
        <div className="edit-task">
          {/* Title */}
          <Titlesection
            user={user}
            stringId={stringId}
            TitleInput={TitleInput}
          />
          {/* Sub-tasks section */}
          <SubTasksection
            user={user}
            stringId={stringId}
            completecheckbox={completecheckbox}
            trachicon={trachicon}
          />

          {/* Add-more BTN && Delete BTN */}
          <Btnsection user={user} stringId={stringId} deleteBtn={deleteBtn} />
        </div>}

        <Footer />
      </div>
    );
  }
};

export default EditTask;
