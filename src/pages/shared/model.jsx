import React from 'react';

const Model = ({closeModel}) => {
    return (
      <div className="parent-of-model"><form className={`model`}>
          <div
            onClick={() => {
             // setshowModel(false);
             closeModel()
            }}
            className="close"
          >
            X
          </div>
        
        </form></div>
    );
}

export default Model;

//  <input
//             onChange={(eo) => {
//               setresetPass(eo.target.value);
//             }}
//             required
//             placeholder="Email :"
//             type="email"
//           />
//           <button
//             onClick={(eo) => {
//               resetpasssword(eo);
//             }}
//             className="deleted"
//           >
//             reset password
//           </button>
//           {showSendEmail && (
//             <p className="check-email">pleace check yiur email to reset</p>
//           )}