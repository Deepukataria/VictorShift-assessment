// toolbar.js

import {DraggableNode} from "./draggableNode";
import {SubmitButton} from "./submit";

export const PipelineToolbar = () => {
  const nodeTypes = [
    {type: "customInput", label: "Input", color: "#10b981"},
    {type: "llm", label: "LLM", color: "#8b5cf6"},
    {type: "customOutput", label: "Output", color: "#ef4444"},
    {type: "text", label: "Text", color: "#3b82f6"},
    {type: "number", label: "Number", color: "#f59e0b"},
    {type: "condition", label: "Condition", color: "#6366f1"},
    {type: "transform", label: "Transform", color: "#06b6d4"},
    {type: "api", label: "API", color: "#8b5cf6"},
    {type: "display", label: "Display", color: "#f59e0b"},
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-header">
        <h2 className="toolbar-title">VectorShift Frontend Assessment</h2>
        <SubmitButton />
      </div>

      <p className="toolbar-description">
        Drag and drop nodes to build your pipeline. Each node represents a
        specific operation such as input handling, processing, conditions, or
        output.
      </p>
      <div className="toolbar-nodes">
        {nodeTypes.map((node) => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
            color={node.color}
          />
        ))}
      </div>
    </div>
  );
};
