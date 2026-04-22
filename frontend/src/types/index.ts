export interface FlowNodeData {
  label?: string;
  prompt?: string;
  model?: string;
  voice?: string;
  speed?: string;
  value?: string;
  [key: string]: any;
}

export interface FlowNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: FlowNodeData;
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export interface WorkflowGraph {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface ExecutionResult {
  success: boolean;
  message: string;
  outputs?: Record<string, any>;
  audioBase64?: string;
  audioUrl?: string;
}
