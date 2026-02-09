import React from 'react';
import './model.css';
const Model = ({closeModel , children}) => {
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
        {children}
        </form>
        </div>
    );
}

export default Model;

