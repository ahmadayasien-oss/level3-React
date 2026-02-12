import Model from 'pages/shared/model';
import React from 'react';

const HomeModel = ({titleInput ,addBTN ,detailsInput ,submitBTN ,closeModel
    , taskTitle ,subTask ,array ,showLoading
}) => {
    return (
        <Model closeModel={closeModel}>
                <div className="task-model">
                  <div className="task-model-inner">
                    <input
                      value={taskTitle}
                      onChange={(eo) => {
                        titleInput(eo);
                      }}
                      required
                      placeholder="Add title :"
                      type="text"
                    />
                    <div className="details-row flex">
                      <input
                        onChange={(eo) => {
                            detailsInput(eo);
                        }}
                        required
                        placeholder="details"
                        type="text"
                        value={subTask}
                      />
                      <button
                        onClick={(eo) => {
                          
                          addBTN(eo);
                        }}
                        className="add-btn"
                      >
                        Add
                      </button>
                    </div>
                    <ul>
                      {array.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {/* <ul>
                  <li>html</li>
                  <li>css</li>
                </ul>
                 */}
                    <button
                      onClick={async (eo) => {
                        submitBTN(eo);
                      }}
                      className="submit-btn"
                    >
                      {/* Submit */}
                      {showLoading ? (
                        <div className="my-spinner"></div>
                      ) : (
                        "submit"
                      )}
                    </button>
                  </div>
                </div>
              </Model>
    );
}

export default HomeModel;
