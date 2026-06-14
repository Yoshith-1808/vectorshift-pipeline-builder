// textNode.js — Text node with dynamic resize and {{ variable }} handle parsing
// Part 3 implementation: dynamic size + variable extraction

import { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import useStore from '../store';

const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [nodeSize, setNodeSize] = useState({ width: 240, height: 'auto' });
  const textareaRef = useRef(null);
  const measureRef = useRef(null);

  // Parse {{ variable }} patterns from text
  const parseVariables = useCallback((inputText) => {
    const regex = /\{\{\s*(\w+)\s*\}\}/g;
    const vars = [];
    const seen = new Set();
    let match;
    while ((match = regex.exec(inputText)) !== null) {
      const varName = match[1];
      if (!seen.has(varName)) {
        seen.add(varName);
        vars.push(varName);
      }
    }
    return vars;
  }, []);

  // Dynamic resize based on text content
  const recalculateSize = useCallback(() => {
    if (!measureRef.current) return;
    const el = measureRef.current;
    el.textContent = text || ' ';
    
    // Measure width needed
    const measuredWidth = Math.min(Math.max(el.scrollWidth + 40, 240), 500);
    
    // Measure height from textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollH = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = scrollH + 'px';
    }

    setNodeSize({ width: measuredWidth, height: 'auto' });
  }, [text]);

  // Update variables and size when text changes
  useEffect(() => {
    const newVars = parseVariables(text);
    setVariables(newVars);
    updateNodeField(id, 'text', text);
    recalculateSize();
  }, [text, id, updateNodeField, parseVariables, recalculateSize]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  // Calculate handle positions for dynamic variable handles
  const getInputHandleTop = (index, total) => {
    if (total === 0) return '50%';
    const headerHeight = 37; // approximate header height in px
    const bodyPadding = 12;
    const startOffset = headerHeight + bodyPadding + 20;
    const spacing = 24;
    return startOffset + index * spacing;
  };

  return (
    <div
      className="base-node"
      style={{
        '--node-accent': 'var(--node-text)',
        minWidth: `${nodeSize.width}px`,
      }}
    >
      {/* Header */}
      <div className="node-header">
        <span className="node-header-icon">📝</span>
        <span className="node-header-title">Text</span>
      </div>

      {/* Body */}
      <div className="node-body">
        <div className="node-field">
          <label className="node-field-label">Content</label>
          <textarea
            ref={textareaRef}
            className="node-field-textarea"
            value={text}
            onChange={handleTextChange}
            placeholder="Type text here... Use {{ variableName }} for dynamic inputs"
            style={{
              minHeight: '60px',
              overflow: 'hidden',
            }}
          />
        </div>
        {variables.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {variables.map((v) => (
              <span
                key={v}
                style={{
                  fontSize: '10px',
                  padding: '2px 8px',
                  background: 'rgba(245, 158, 11, 0.15)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  borderRadius: '100px',
                  color: '#f59e0b',
                  fontWeight: 500,
                }}
              >
                {v}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Hidden measurement span for width calculation */}
      <span
        ref={measureRef}
        style={{
          position: 'absolute',
          visibility: 'hidden',
          whiteSpace: 'pre',
          fontFamily: "'Inter', sans-serif",
          fontSize: '12px',
          pointerEvents: 'none',
        }}
      />

      {/* Dynamic variable input handles (left side) */}
      {variables.map((varName, idx) => (
        <div key={`var-${varName}`} className="handle-wrapper">
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${varName}`}
            style={{ top: `${getInputHandleTop(idx, variables.length)}px` }}
          />
          <span
            className="handle-label handle-label-left"
            style={{ top: `${getInputHandleTop(idx, variables.length)}px` }}
          >
            {varName}
          </span>
        </div>
      ))}

      {/* Output handle (right side) */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%' }}
      />
      <span
        className="handle-label handle-label-right"
        style={{ top: '50%' }}
      >
        Output
      </span>
    </div>
  );
};

export default TextNode;
