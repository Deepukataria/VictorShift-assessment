import { useState } from "react"
import { Position } from "reactflow";
import { BaseNode } from "./BaseNode";

export const NumberNode = ({ id, data }) => {
  const [value, setValue] = useState(data?.value || 0);

  const handleValueChange = (e) => {
    setValue(parseFloat(e.target.value))
  }

  const handles = [{
    type: "source",
    position: Position.Right,
    id: `${id}-number`,
    style: { background: "#f59e0b" },
  }]

  return (
    <BaseNode id={id} data={data} type="number" title="Number" handles={handles}>
      <div className="node-form">
        <div className="form-group">
          <label>Value: </label>
          <input type="number" value={value} onChange={handleValueChange} className="node-input" step="0.1" />
        </div>
      </div>
    </BaseNode>
  )
}