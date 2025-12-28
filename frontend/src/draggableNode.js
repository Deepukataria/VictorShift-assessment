// draggableNode.js

export const DraggableNode = ({type, label, color}) => {
  const onDragStart = (event, nodeType) => {
    const appData = {nodeType};
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="draggable-node"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        color: color,
      }}
      draggable
    >
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: "50%",
          backgroundColor: `${color}20`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
          fontWeight: "bold",
          color: color,
        }}
      >
        {label.charAt(0)}
      </div>
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};
