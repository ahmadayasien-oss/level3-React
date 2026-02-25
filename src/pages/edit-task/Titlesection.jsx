import React, { useRef } from 'react';
import { useDocument } from "react-firebase-hooks/firestore";
import { db } from '../../firebase/config';
// import { deleteField, doc, updateDoc} from "firebase/firestore";
import {  doc } from "firebase/firestore";
const Titlesection = ({user , stringId ,TitleInput}) => {
    const inputElement = useRef(null);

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
            <input style={{textDecoration:value.data().complete?"line-through  red":null}}
             ref={inputElement}
 onChange={async(eo) => {
            TitleInput(eo)
            }

           } 
              defaultValue={value.data().title}
              className="title-input center"
              type="text"
            />
            <i onClick={() => {
                              inputElement.current.focus();

            }} className="fa-regular fa-pen-to-square"></i>
          </h1>
           {/* <button onClick={async() => {
            await updateDoc(doc(db, user.uid, stringId), {
title: deleteField()
});

           }} className='deleted'>delete title</button> */}
        </section>

    )
  }
}

export default Titlesection;
