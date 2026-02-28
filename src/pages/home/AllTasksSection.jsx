import { useCollection } from "react-firebase-hooks/firestore";
import { collection, orderBy, query, where } from "firebase/firestore";
import { db } from "../../firebase/config";
import { Link } from "react-router-dom";
import Moment from "react-moment";
import { useState } from "react";

const AllTasksSection = ({ user }) => {
  // const [value, loading, error] = useCollection(collection(db, user.uid));
  // const [order, setorder] = useState("asc");
  const allTasks = query(collection(db, user.uid), orderBy("id"));
  const completedTasks = query(collection(db, user.uid), where("complete","==",true));
  const uncompletedTsaks = query(collection(db, user.uid), where("complete","==",false));

  const [initialdata, setinitialdata] = useState(
    allTasks
  )
  ;

  const [value, loading, error] = useCollection(initialdata);
  const [isFullOpacity, setisFullOpacity] = useState(false);
  const [selectValue, setselectValue] = useState("aa");
  if (loading) {
    return (
      <main className="load">
        <p>loading .........</p>
      </main>
    );
  }
  if (error) {
    return (
      <div>
        <p>Error</p>
      </div>
    );
  }
  if (value) {
    return (
      <div>
        {/* Option  filtered Data */}
        <section
          style={{ justifyContent: "center" }}
          className="parent-of-btns mtt flex"
        >
        {selectValue ==="aa" &&  <div>
           <button
             style={{ opacity: isFullOpacity ? "1" : "0.3" }}
             onClick={() => {
               setisFullOpacity(true)
               setinitialdata(
                 query(collection(db, user.uid), orderBy("id", "desc")),
               );
             }}
           >
             Newst First
           </button>
           <button
             style={{ opacity: isFullOpacity ? "0.3" : "1" }}
             onClick={() => {
               setisFullOpacity(false)
               setinitialdata(
                 query(collection(db, user.uid), orderBy("id", "asc")),
               );
             }}
           >
             Oldest First
           </button>
         </div> }
          <select style={{alignSelf:"flex-end"}}
           value={selectValue} onChange={(eo) => {
          if(eo.target.value=="aa")
            { 
              setisFullOpacity(false)
              setselectValue("aa")
              setinitialdata( allTasks)
         }else if (eo.target.value=="bb"){
          setselectValue("bb")
         setinitialdata(completedTasks )
        }else if(eo.target.value=="cc"){
          setselectValue("cc")
          setinitialdata( uncompletedTsaks)
        }

         }} id="browser">
            <option value="aa">all tasks</option>
            <option value="bb">completed</option>
            <option value="cc">not completed</option>
          </select>
        </section>
        <section className="all-task flex mtt">
          {value.docs.length === 0 && (
            <h1>congratualation! you are finished all task </h1>
          )}
          {value.docs.map((item) => {
            return (
              <article key={item.data().id} className="one-task">
                <Link className="task-link" to={`/edit-task/${item.data().id}`}>
                  <h2>{item.data().title}</h2>
                  <ul>
                    {item.data().details.map((item, index) => {
                      if (index < 2) {
                        return <li key={item}>{item}</li>;
                      } else {
                        return false;
                      }
                    })}
                  </ul>
                  <p className="time">
                    {" "}
                    <Moment className="pro" ago fromNow date={item.data().id} />
                  </p>
                </Link>
              </article>
            );
          })}
        </section>
      </div>
    );
  }
};

export default AllTasksSection;
