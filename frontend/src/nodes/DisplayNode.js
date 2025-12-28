import {BaseNode} from "./BaseNode";
import {Position} from "reactflow";

export const DisplayNode = ({id, data}) => {
  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-input`,
      style: {background: "#f59e0b"},
    },
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      type="display"
      title="Display"
      handles={handles}
    >
      <div className="display-content">
        <span className="display-icon">📊</span>
        <span className="display-text">Shows output in UI</span>
      </div>
    </BaseNode>
  );
};
