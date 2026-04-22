package com.paiagent.engine;

import java.util.HashMap;
import java.util.Map;

public class ExecutionContext {
    private final Map<String, Object> variables = new HashMap<>();
    private final Map<String, Object> nodeOutputs = new HashMap<>();

    public void setVariable(String key, Object value) {
        variables.put(key, value);
    }

    public Object getVariable(String key) {
        return variables.get(key);
    }

    public void setNodeOutput(String nodeId, Object output) {
        nodeOutputs.put(nodeId, output);
    }

    public Object getNodeOutput(String nodeId) {
        return nodeOutputs.get(nodeId);
    }

    public Map<String, Object> getVariables() {
        return new HashMap<>(variables);
    }
}
