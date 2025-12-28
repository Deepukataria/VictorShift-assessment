import {Handle} from "reactflow";
import "../baseNode.css";
import {useStore} from "../store";

export const BaseNode = ({id, data, type, title, handles, children}) => {
  const removeNode = useStore((state) => state.removeNode);
  return (
    <div className="base-node">
      <div className="node-header">
        <span className="node-title">{title}</span>
        {/* <span className="node-type">{type}</span> */}
        <button
          className="node-close-btn"
          onClick={() => removeNode(id)}
          title="Delete node"
        >
          ✕
        </button>
      </div>

      <div className="node-content">{children}</div>

      {handles &&
        handles.map((handle) => (
          <Handle
            key={handle.id}
            type={handle.type}
            position={handle.position}
            id={handle.id}
            style={handle.style}
          />
        ))}
    </div>
  );
};
