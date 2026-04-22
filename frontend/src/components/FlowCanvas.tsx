import React, { useCallback, useRef } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Connection,
  type Node,
  type ReactFlowInstance,
  type NodeChange,
  type EdgeChange,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Button, Tooltip } from 'antd';
import { BugOutlined, ClearOutlined } from '@ant-design/icons';
import { useWorkflowStore } from '@/store/workflowStore';
import UserInputNode from '@/nodes/UserInputNode';
import LLMNode from '@/nodes/LLMNode';
import AudioNode from '@/nodes/AudioNode';
import EndNode from '@/nodes/EndNode';

const nodeTypesMap = {
  userInput: UserInputNode,
  llm: LLMNode,
  audio: AudioNode,
  end: EndNode,
};

let idCounter = 0;
const getId = () => `node_${++idCounter}`;

const FlowCanvas: React.FC = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = React.useState<ReactFlowInstance | null>(null);

  const nodes = useWorkflowStore((s) => s.nodes);
  const edges = useWorkflowStore((s) => s.edges);
  const setDebugOpen = useWorkflowStore((s) => s.setDebugOpen);
  const setNodes = useWorkflowStore((s) => s.setNodes);
  const setEdges = useWorkflowStore((s) => s.setEdges);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      const updated = applyNodeChanges(changes, nodes as any);
      setNodes(updated as any);
    },
    [nodes, setNodes]
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      const updated = applyEdgeChanges(changes, edges as any);
      setEdges(updated as any);
    },
    [edges, setEdges]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      const edge = addEdge(connection, edges as any);
      setEdges(edge as any);
    },
    [edges, setEdges]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || !reactFlowInstance || !reactFlowWrapper.current) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const newNode: Node = {
        id: getId(),
        type,
        position,
        data: { label: type },
      };

      setNodes([...nodes, newNode as any]);
    },
    [reactFlowInstance, nodes, setNodes]
  );

  const clearCanvas = () => {
    setNodes([]);
    setEdges([]);
  };

  return (
    <div className="flow-canvas-wrapper" ref={reactFlowWrapper}>
      <div className="flow-canvas-toolbar">
        <Tooltip title="调试工作流">
          <Button
            type="primary"
            icon={<BugOutlined />}
            onClick={() => setDebugOpen(true)}
          >
            调试
          </Button>
        </Tooltip>
        <Tooltip title="清空画布">
          <Button icon={<ClearOutlined />} onClick={clearCanvas} danger>
            清空
          </Button>
        </Tooltip>
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={setReactFlowInstance}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypesMap as any}
        fitView
        style={{ width: '100%', height: '100%' }}
      >
        <Background gap={16} size={1} color="#e5e5e5" />
        <Controls />
        <MiniMap nodeStrokeWidth={3} zoomable pannable />
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;
