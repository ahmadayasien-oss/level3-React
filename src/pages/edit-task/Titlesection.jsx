import React from 'react';
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from '../../firebase/config';

const Titlesection = ({user}) => {
    const [value, loading, error] = useCollection(collection(db,user.uid));
    return (
         <section className="title center">
          <h1>
            <input
              value={"Ahmad yaseen"}
              className="title-input center"
              type="text"
            />
            <i className="fa-regular fa-pen-to-square"></i>
          </h1>
        </section>

    );
}

export default Titlesection;
