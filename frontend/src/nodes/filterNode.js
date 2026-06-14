// filterNode.js — Conditional filter/routing node

import { useState } from 'react';
import BaseNode from './BaseNode';
import useStore from '../store';

const FilterNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [condition, setCondition] = useState(data?.condition || 'Contains');
  const [value, setValue] = useState(data?.value || '');

  const handleConditionChange = (e) => {
    setCondition(e.target.value);
    updateNodeField(id, 'condition', e.target.value);
  };

  const handleValueChange = (e) => {
    setValue(e.target.value);
    updateNodeField(id, 'value', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="🔀"
      accent="var(--node-filter)"
      inputs={[{ id: 'input', label: 'Input' }]}
      outputs={[
        { id: 'true', label: 'True ✓' },
        { id: 'false', label: 'False ✗' },
      ]}
    >
      <div className="node-field">
        <label className="node-field-label">Condition</label>
        <select className="node-field-select" value={condition} onChange={handleConditionChange}>
          <option value="Contains">Contains</option>
          <option value="Equals">Equals</option>
          <option value="Not Equals">Not Equals</option>
          <option value="Greater Than">Greater Than</option>
          <option value="Less Than">Less Than</option>
          <option value="Starts With">Starts With</option>
          <option value="Ends With">Ends With</option>
          <option value="Is Empty">Is Empty</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-field-label">Value</label>
        <input
          className="node-field-input"
          type="text"
          value={value}
          onChange={handleValueChange}
          placeholder="Comparison value..."
        />
      </div>
    </BaseNode>
  );
};

export default FilterNode;
