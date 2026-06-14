// toolbar.js — Pipeline toolbar with all draggable node types

import DraggableNode from './draggableNode';

const PipelineToolbar = () => {
  const nodeTypes = [
    { type: 'customInput', label: 'Input', icon: '📥' },
    { type: 'customOutput', label: 'Output', icon: '📤' },
    { type: 'llm', label: 'LLM', icon: '🧠' },
    { type: 'text', label: 'Text', icon: '📝' },
    { type: 'math', label: 'Math', icon: '🔢' },
    { type: 'timer', label: 'Timer', icon: '⏱️' },
    { type: 'api', label: 'API', icon: '🌐' },
    { type: 'filter', label: 'Filter', icon: '🔀' },
    { type: 'note', label: 'Note', icon: '📌' },
  ];

  return (
    <div className="pipeline-toolbar">
      <span className="toolbar-label">Nodes</span>
      <div className="toolbar-divider" />
      {nodeTypes.map((node) => (
        <DraggableNode
          key={node.type}
          type={node.type}
          label={node.label}
          icon={node.icon}
        />
      ))}
    </div>
  );
};

export default PipelineToolbar;
