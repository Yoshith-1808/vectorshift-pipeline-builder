// draggableNode.js — Draggable chip component for the toolbar

const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event) => {
    if (event?.dataTransfer) {
      event.dataTransfer.setData('application/reactflow', type);
      event.dataTransfer.effectAllowed = 'move';
    }
  };

  return (
    <div
      className="draggable-node"
      onDragStart={onDragStart}
      draggable
    >
      <span className="node-icon">{icon}</span>
      <span className="node-label">{label}</span>
    </div>
  );
};

export default DraggableNode;
