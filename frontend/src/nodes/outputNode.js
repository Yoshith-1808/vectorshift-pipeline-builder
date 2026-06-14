// outputNode.js — Output node refactored to use BaseNode abstraction

import { useState } from 'react';
import BaseNode from './BaseNode';
import useStore from '../store';

const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'outputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
    updateNodeField(id, 'outputType', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="📤"
      accent="var(--node-output)"
      inputs={[{ id: 'value', label: 'Value' }]}
    >
      <div className="node-field">
        <label className="node-field-label">Name</label>
        <input
          className="node-field-input"
          type="text"
          value={currName}
          onChange={handleNameChange}
          placeholder="Output name..."
        />
      </div>
      <div className="node-field">
        <label className="node-field-label">Type</label>
        <select className="node-field-select" value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default OutputNode;
