// outputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  const handles = [{
    type: 'target',
    position: Position.Left,
    id: `${id}-value`,
    style: { background: "#ef4444" }
  }]

  return (
    <BaseNode id={id} data={data} type="output" title="Output" handles={handles}>
      <div className='node-form'>
        <div className='form-group'>
          <label>
            Name:
          </label>
          <input
            type="text"
            value={currName}
            onChange={handleNameChange}
            className='node-input'
          />
        </div>
        <div className='form-group'>
          <label>
            Type:
          </label>
          <select value={outputType} onChange={handleTypeChange} className='node-select'>
            <option value="Text">Text</option>
            <option value="File">File</option>
            <option value="Image">Image</option>
            <option value="JSON">JSON</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
}
