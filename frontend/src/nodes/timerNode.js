// timerNode.js — Timer/Delay node

import { useState } from 'react';
import BaseNode from './BaseNode';
import useStore from '../store';

const TimerNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [duration, setDuration] = useState(data?.duration || '1000');

  const handleDurationChange = (e) => {
    setDuration(e.target.value);
    updateNodeField(id, 'duration', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="Timer"
      icon="⏱️"
      accent="var(--node-timer)"
      inputs={[{ id: 'trigger', label: 'Trigger' }]}
      outputs={[{ id: 'done', label: 'Done' }]}
    >
      <div className="node-field">
        <label className="node-field-label">Duration (ms)</label>
        <input
          className="node-field-input"
          type="number"
          value={duration}
          onChange={handleDurationChange}
          placeholder="1000"
          min="0"
          step="100"
        />
      </div>
      <span className="node-info-text">
        Delays execution by the specified number of milliseconds before passing through.
      </span>
    </BaseNode>
  );
};

export default TimerNode;
