import React from 'react';
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from '../../firebase/config';
import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore"
import Moment from 'react-moment';
const SubTasksection = ({user , stringId}) => {
        const [value, loading, error] = useDocument(doc(db, user.uid, stringId));

         if (loading) {
    return (
      <div>
       
        <main className="load">
          <p>loading .........</p>
        </main>
        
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
  if(value){
    return (
        <section className="sub-task mtt">
          <div className="parent-time">
            <p className="time"><Moment className="pro" ago fromNow date={value.data().id}/></p>
            <div>
              <input id="checkbox" type="checkbox" />
              <label htmlFor="checkbox">Completed </label>
            </div>
          </div>

          <ul>
          {value.data().details.map((item) => {
            return(
              <li key={item} className="card-task flex">
              <p> {item} </p>
              <i className="fa-solid fa-trash"></i>
            </li>
            )
          })}

          
          </ul>
        </section>
    );
  }
}

export default SubTasksection;
