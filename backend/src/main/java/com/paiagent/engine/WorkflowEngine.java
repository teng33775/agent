package com.paiagent.engine;

import com.paiagent.model.FlowEdge;
import com.paiagent.model.FlowNode;
import com.paiagent.model.WorkflowGraph;
import org.springframework.stereotype.Component;

import java.util.*;

@Component
public class WorkflowEngine {

    private final Map<String, NodeExecutor> executors = new HashMap<>();

    public WorkflowEngine(List<NodeExecutor> executorList) {
        for (NodeExecutor executor : executorList) {
            executors.put(executor.getType(), executor);
        }
    }

    public ExecutionContext execute(WorkflowGraph workflow, String userInput) {
        ExecutionContext context = new ExecutionContext();
        context.setVariable("userInput", userInput);

        List<FlowNode> nodes = workflow.getNodes();
        List<FlowEdge> edges = workflow.getEdges();

        // Build adjacency map
        Map<String, List<String>> adjacency = new HashMap<>();
        Map<String, FlowNode> nodeMap = new HashMap<>();

        for (FlowNode node : nodes) {
            nodeMap.put(node.getId(), node);
            adjacency.put(node.getId(), new ArrayList<>());
        }

        for (FlowEdge edge : edges) {
            adjacency.get(edge.getSource()).add(edge.getTarget());
        }

        // Topological execution starting from userInput nodes
        Set<String> visited = new HashSet<>();
        Queue<String> queue = new LinkedList<>();

        for (FlowNode node : nodes) {
            if ("userInput".equals(node.getType())) {
                queue.add(node.getId());
            }
        }

        if (queue.isEmpty() && !nodes.isEmpty()) {
            // If no userInput node, start with first node
            queue.add(nodes.get(0).getId());
        }

        while (!queue.isEmpty()) {
            String nodeId = queue.poll();
            if (visited.contains(nodeId)) {
                continue;
            }
            visited.add(nodeId);

            FlowNode node = nodeMap.get(nodeId);
            if (node == null) continue;

            NodeExecutor executor = executors.get(node.getType());
            if (executor != null) {
                Object output = executor.execute(node, context);
                if ("llm".equals(node.getType())) {
                    context.setVariable("llmOutput", output);
                }
            }

            for (String nextId : adjacency.getOrDefault(nodeId, Collections.emptyList())) {
                if (!visited.contains(nextId)) {
                    queue.add(nextId);
                }
            }
        }

        return context;
    }
}
