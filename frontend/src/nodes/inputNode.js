// inputNode.js — Input node refactored to use BaseNode abstraction

import { useState } from 'react';
import BaseNode from './BaseNode';
import useStore from '../store';

const InputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    updateNodeField(id, 'inputName', e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
    updateNodeField(id, 'inputType', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="📥"
      accent="var(--node-input)"
      outputs={[{ id: 'value', label: 'Value' }]}
    >
      <div className="node-field">
        <label className="node-field-label">Name</label>
        <input
          className="node-field-input"
          type="text"
          value={currName}
          onChange={handleNameChange}
          placeholder="Input name..."
        />
      </div>
      <div className="node-field">
        <label className="node-field-label">Type</label>
        <select className="node-field-select" value={inputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default InputNode;
