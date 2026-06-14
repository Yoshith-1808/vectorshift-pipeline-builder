// BaseNode.js — Shared node abstraction for all pipeline node types
// Renders a styled card with configurable handles, header, and body content.

import { Handle, Position } from 'reactflow';

/**
 * BaseNode: A reusable abstraction for all pipeline nodes.
 *
 * Props:
 * - id:       (string) The unique node id from React Flow
 * - title:    (string) Display name shown in the header
 * - icon:     (string) Emoji icon for the header
 * - accent:   (string) CSS color for the accent strip (top border of header)
 * - inputs:   (Array)  Array of { id, label } for left-side target handles
 * - outputs:  (Array)  Array of { id, label } for right-side source handles
 * - children: (node)   Body content rendered inside the node card
 * - style:    (object) Optional extra styles for the outer container
 */
const BaseNode = ({ id, title, icon, accent, inputs = [], outputs = [], children, style = {} }) => {
  // Calculate handle vertical positions evenly spaced
  const getHandleTop = (index, total) => {
    if (total === 1) return '50%';
    const padding = 20; // percent from top/bottom
    const step = (100 - 2 * padding) / (total - 1);
    return `${padding + index * step}%`;
  };

  return (
    <div className="base-node" style={{ '--node-accent': accent, ...style }}>
      {/* Header */}
      <div className="node-header">
        <span className="node-header-icon">{icon}</span>
        <span className="node-header-title">{title}</span>
      </div>

      {/* Body content */}
      <div className="node-body">
        {children}
      </div>

      {/* Input handles (left side, target) */}
      {inputs.map((input, idx) => (
        <div key={`input-${input.id}`} className="handle-wrapper">
          <Handle
            type="target"
            position={Position.Left}
            id={`${id}-${input.id}`}
            style={{ top: getHandleTop(idx, inputs.length) }}
          />
          {input.label && (
            <span
              className="handle-label handle-label-left"
              style={{ top: getHandleTop(idx, inputs.length) }}
            >
              {input.label}
            </span>
          )}
        </div>
      ))}

      {/* Output handles (right side, source) */}
      {outputs.map((output, idx) => (
        <div key={`output-${output.id}`} className="handle-wrapper">
          <Handle
            type="source"
            position={Position.Right}
            id={`${id}-${output.id}`}
            style={{ top: getHandleTop(idx, outputs.length) }}
          />
          {output.label && (
            <span
              className="handle-label handle-label-right"
              style={{ top: getHandleTop(idx, outputs.length) }}
            >
              {output.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default BaseNode;
