import React from 'react';
import { useDocument } from "react-firebase-hooks/firestore";
import { doc } from "firebase/firestore"
import { db } from '../../firebase/config';

const Titlesection = ({user , stringId}) => {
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
         <section className="title center">
          <h1>
            <input
              defaultValue={value.data().title}
              className="title-input center"
              type="text"
            />
            <i className="fa-regular fa-pen-to-square"></i>
          </h1>
        </section>

    )
  }
}

export default Titlesection;
