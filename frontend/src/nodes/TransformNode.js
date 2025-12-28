import {useState} from "react";
import {BaseNode} from "./BaseNode";
import {Position} from "reactflow";

export const TransformNode = ({id, data}) => {
  const [operation, setOperation] = useState(data?.operation || "uppercase");

  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-input`,
      style: {background: "#06b6d4"},
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-output`,
      style: {background: "#06b6d4"},
    },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      type="transform"
      title="Transform"
      handles={handles}
    >
      <div className="node-form">
        <div className="form-group">
          <label>Operation:</label>
          <select
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
            className="node-select"
          >
            <option value="uppercase">To Uppercase</option>
            <option value="lowercase">To Lowercase</option>
            <option value="trim">Trim Whitespaces</option>
            <option value="reverse">Reverse String</option>
            <option value="extract">Extract Numbers</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};
