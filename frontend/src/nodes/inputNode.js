//inputNode.js

import {useState} from "react";
import {Position} from "reactflow";
import {BaseNode} from "./BaseNode";

export const InputNode = ({id, data}) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  const handles = [
    {
      type: "source",
      position: Position.Right,
      id: `${id}-value`,
      style: {background: "#10b981"},
    },
  ];

  return (
    <BaseNode id={id} data={data} type="input" title="Input" handles={handles}>
      <div className="node-form">
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={currName}
            onChange={handleNameChange}
            className="node-input"
          />
        </div>
        <div className="form-group">
          <label>Type:</label>
          <select
            value={inputType}
            onChange={handleTypeChange}
            className="node-select"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};
