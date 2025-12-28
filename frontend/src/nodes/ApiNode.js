import {useState} from "react";
import {BaseNode} from "./BaseNode";
import {Position} from "reactflow";

export const ApiNode = ({id, data}) => {
  const [url, setUrl] = useState(data?.url || "https://www.google.com");
  const [method, setMethod] = useState(data?.method || "GET");

  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-input`,
      style: {background: "#8b5cf6"},
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-response`,
      style: {background: "#8b5cf6"},
    },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      type="api"
      title="API Request"
      handles={handles}
    >
      <div className="node-form">
        <div className="form-group">
          <label>Method:</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="node-select"
            style={{width: "80px"}}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>

        <div className="form-group">
          <label>URL:</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="node-input"
          />
        </div>
      </div>
    </BaseNode>
  );
};
