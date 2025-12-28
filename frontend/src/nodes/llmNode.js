// llmNode.js
import {Position} from "reactflow";
import {BaseNode} from "./BaseNode";

export const LLMNode = ({id, data}) => {
  const handles = [
    {
      type: "target",
      position: Position.Left,
      id: `${id}-system`,
      style: {top: "30%", background: "#8b5cf6"},
    },
    {
      type: "target",
      position: Position.Left,
      id: `${id}-prompt`,
      style: {top: "70%", background: "#8b5cf6"},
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
      type="llm"
      title="LLM Model"
      handles={handles}
    >
      <div className="node-info">
        <div className="model-info">
          <span className="model-name">GPT-4</span>
          <span className="model-status">Ready</span>
        </div>
        <div className="model-stats">
          <div className="stat">
            <span className="stat-label">Tokens:</span>
            <span className="stat-value">1024</span>
          </div>
        </div>
      </div>
    </BaseNode>
  );
};
