import React from 'react';
// import { useCollection } from "react-firebase-hooks/firestore";
// import { collection } from "firebase/firestore";
// import { db } from '../../firebase/config';
const Btnsection = ({user ,stringId ,deleteBtn}) => {
    // const [value, loading, error] = useCollection(collection(db,user.uid));
    return (
       <section className="center mtt">
        

          <div>
            <button onClick={(eo) => {
              deleteBtn(eo)
            }} className="deleted mt">Delete task</button>
            
          </div>
        </section>
    );
}

export default Btnsection;
