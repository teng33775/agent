package com.paiagent.model;

import java.util.List;
import java.util.Map;

public class WorkflowGraph {
    private List<FlowNode> nodes;
    private List<FlowEdge> edges;

    public List<FlowNode> getNodes() { return nodes; }
    public void setNodes(List<FlowNode> nodes) { this.nodes = nodes; }
    public List<FlowEdge> getEdges() { return edges; }
    public void setEdges(List<FlowEdge> edges) { this.edges = edges; }
}
