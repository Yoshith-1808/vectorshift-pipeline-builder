// mathNode.js — Math/Arithmetic operation node

import { useState } from 'react';
import BaseNode from './BaseNode';
import useStore from '../store';

const MathNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [operation, setOperation] = useState(data?.operation || 'Add');

  const handleOperationChange = (e) => {
    setOperation(e.target.value);
    updateNodeField(id, 'operation', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Math"
      icon="🔢"
      accent="var(--node-math)"
      inputs={[
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ]}
      outputs={[{ id: 'result', label: 'Result' }]}
    >
      <div className="node-field">
        <label className="node-field-label">Operation</label>
        <select className="node-field-select" value={operation} onChange={handleOperationChange}>
          <option value="Add">Add (+)</option>
          <option value="Subtract">Subtract (−)</option>
          <option value="Multiply">Multiply (×)</option>
          <option value="Divide">Divide (÷)</option>
          <option value="Modulo">Modulo (%)</option>
          <option value="Power">Power (^)</option>
        </select>
      </div>
    </BaseNode>
  );
};

export default MathNode;
