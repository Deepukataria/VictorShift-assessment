import {useState} from "react";
import {Position} from "reactflow";
import {BaseNode} from "./BaseNode";

export const ConditionNode = ({id, data}) => {
  const [condition, setCondition] = useState(data?.condition || "a>b");

  const handleConditionChange = (e) => {
    setCondition(e.target.value);
  };

  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-input`,
      style: {background: "#6366f1"},
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-true`,
      style: {top: "30%", background: "#10b981"},
    },
    {
      type: "source",
      position: Position.Right,
      id: `${id}-false`,
      style: {top: "70%", background: "#ef4444"},
    },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      type="condition"
      title="Condition"
      handles={handles}
    >
      <div className="node-form">
        <div className="form-group">
          <label>Condition: </label>
          <input
            type="text"
            value={condition}
            onChange={handleConditionChange}
            className="node-input"
            placeholder="Enter condition..."
          />
        </div>
      </div>
    </BaseNode>
  );
};
