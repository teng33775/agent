import { create } from 'zustand';
import type { FlowNode, FlowEdge, ExecutionResult } from '@/types';

interface WorkflowState {
  nodes: FlowNode[];
  edges: FlowEdge[];
  debugOpen: boolean;
  debugInput: string;
  executionResult: ExecutionResult | null;
  executing: boolean;
  selectedNode: string | null;

  setNodes: (nodes: FlowNode[] | ((prev: FlowNode[]) => FlowNode[])) => void;
  setEdges: (edges: FlowEdge[] | ((prev: FlowEdge[]) => FlowEdge[])) => void;
  addNode: (node: FlowNode) => void;
  removeNode: (id: string) => void;
  updateNodeData: (id: string, data: any) => void;
  setDebugOpen: (open: boolean) => void;
  setDebugInput: (input: string) => void;
  setExecutionResult: (result: ExecutionResult | null) => void;
  setExecuting: (executing: boolean) => void;
  setSelectedNode: (id: string | null) => void;
  getWorkflow: () => { nodes: FlowNode[]; edges: FlowEdge[] };
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [],
  edges: [],
  debugOpen: false,
  debugInput: '',
  executionResult: null,
  executing: false,
  selectedNode: null,

  setNodes: (nodes) =>
    set((state) => ({
      nodes: typeof nodes === 'function' ? nodes(state.nodes) : nodes,
    })),

  setEdges: (edges) =>
    set((state) => ({
      edges: typeof edges === 'function' ? edges(state.edges) : edges,
    })),

  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),

  removeNode: (id) =>
    set((state) => ({
      nodes: state.nodes.filter((n) => n.id !== id),
      edges: state.edges.filter((e) => e.source !== id && e.target !== id),
    })),

  updateNodeData: (id, data) =>
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...data } } : n
      ),
    })),

  setDebugOpen: (open) => set({ debugOpen: open }),
  setDebugInput: (input) => set({ debugInput: input }),
  setExecutionResult: (result) => set({ executionResult: result }),
  setExecuting: (executing) => set({ executing }),
  setSelectedNode: (id) => set({ selectedNode: id }),

  getWorkflow: () => ({ nodes: get().nodes, edges: get().edges }),
}));
