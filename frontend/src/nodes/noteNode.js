// noteNode.js — Annotation/comment node (no handles, purely decorative)

import { useState } from 'react';
import useStore from '../store';

const NoteNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [text, setText] = useState(data?.text || 'Add a note...');

  const handleTextChange = (e) => {
    setText(e.target.value);
    updateNodeField(id, 'text', e.target.value);
  };

  return (
    <div
      className="base-node"
      style={{
        '--node-accent': 'var(--node-note)',
        minWidth: '200px',
        maxWidth: '320px',
        background: 'rgba(30, 41, 59, 0.4)',
        borderStyle: 'dashed',
      }}
    >
      <div className="node-header">
        <span className="node-header-icon">📌</span>
        <span className="node-header-title">Note</span>
      </div>
      <div className="node-body">
        <textarea
          className="node-field-textarea"
          value={text}
          onChange={handleTextChange}
          placeholder="Write a note or annotation..."
          style={{
            minHeight: '50px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            fontStyle: 'italic',
            resize: 'both',
          }}
        />
      </div>
    </div>
  );
};

export default NoteNode;
