import {useEffect, useRef, useState} from "react";
import {Position, useUpdateNodeInternals} from "reactflow";
import {BaseNode} from "./BaseNode";

export const TextNode = ({id, data}) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  const updateNodeInternals = useUpdateNodeInternals();

  // Extract variables
  useEffect(() => {
    const regex = /\{\{([^{}]+)\}\}/g;
    const matches = [];
    let match;

    regex.lastIndex = 0;
    while ((match = regex.exec(currText)) !== null) {
      const varName = match[1].trim().replace(/[^a-zA-Z0-9_$]/g, "");
      if (varName) matches.push(varName);
    }

    setVariables([...new Set(matches)]);
  }, [currText]);

  //tell React Flow to update handles
  useEffect(() => {
    updateNodeInternals(id);
  }, [variables, id, updateNodeInternals]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.max(
        60,
        textareaRef.current.scrollHeight
      )}px`;
    }
  }, [currText]);

  const getHandles = () => {
    const handles = [];

    variables.forEach((variable, index) => {
      handles.push({
        type: "target",
        position: Position.Left,
        id: `${id}-${variable}`,
        style: {
          top: `${((index + 1) * 100) / (variables.length + 1)}%`,
          background: "#3b82f6",
        },
      });
    });

    handles.push({
      type: "source",
      position: Position.Right,
      id: `${id}-output`,
      style: {background: "#3b82f6"},
    });

    return handles;
  };

  return (
    <BaseNode
      id={id}
      data={data}
      type="text"
      title="Text Processing"
      handles={getHandles()}
    >
      <div className="text-node-content">
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          className="text-node-textarea"
        />

        {variables.length > 0 && (
          <div className="variables-section">
            <div className="variables-label">Detected Variables:</div>
            <div className="variables-list">
              {variables.map((v) => (
                <span key={v} className="variable-tag">
                  {v}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="text-node-info">
          {" "}
          <span>{currText.length} characters</span>{" "}
          <span>
            {" "}
            {variables.length} variable{variables.length !== 1 ? "s" : ""}{" "}
          </span>{" "}
        </div>
      </div>
    </BaseNode>
  );
};
