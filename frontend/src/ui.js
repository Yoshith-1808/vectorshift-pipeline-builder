// ui.js — React Flow canvas component with drag-and-drop support

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import useStore from './store';

// Import all node types
import InputNode from './nodes/inputNode';
import OutputNode from './nodes/outputNode';
import LLMNode from './nodes/llmNode';
import TextNode from './nodes/textNode';
import MathNode from './nodes/mathNode';
import TimerNode from './nodes/timerNode';
import APINode from './nodes/apiNode';
import FilterNode from './nodes/filterNode';
import NoteNode from './nodes/noteNode';

// Register all node types
const nodeTypes = {
  customInput: InputNode,
  customOutput: OutputNode,
  llm: LLMNode,
  text: TextNode,
  math: MathNode,
  timer: TimerNode,
  api: APINode,
  filter: FilterNode,
  note: NoteNode,
};

const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const getNodeID = useStore((state) => state.getNodeID);
  const addNode = useStore((state) => state.addNode);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);

  const getInitNodeData = (nodeID, type) => {
    return { id: nodeID, nodeType: `${type}` };
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer) {
        const appData = event.dataTransfer.getData('application/reactflow');
        if (appData) {
          const type = appData;
          if (typeof type === 'undefined' || !type) return;

          const position = reactFlowInstance.project({
            x: event.clientX - reactFlowBounds.left,
            y: event.clientY - reactFlowBounds.top,
          });

          const nodeID = getNodeID(type);
          const newNode = {
            id: nodeID,
            type,
            position,
            data: getInitNodeData(nodeID, type),
          };

          addNode(newNode);
        }
      }
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} className="reactflow-wrapper">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
        }}
      >
        <Background
          variant="dots"
          gap={20}
          size={1}
          color="rgba(148, 163, 184, 0.15)"
        />
        <Controls />
        <MiniMap
          nodeStrokeColor="#1e293b"
          nodeColor="#1e293b"
          nodeBorderRadius={8}
          maskColor="rgba(10, 14, 26, 0.85)"
        />
      </ReactFlow>
    </div>
  );
};

export default PipelineUI;
