package com.paiagent.engine.nodes;

import com.paiagent.engine.ExecutionContext;
import com.paiagent.engine.NodeExecutor;
import com.paiagent.model.FlowNode;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Component
public class EndNodeExecutor implements NodeExecutor {
    @Override
    public String getType() {
        return "end";
    }

    @Override
    public Object execute(FlowNode node, ExecutionContext context) {
        Map<String, Object> result = new HashMap<>();
        result.put("status", "completed");
        result.put("message", "工作流执行完成");
        result.put("outputs", context.getVariables());

        context.setNodeOutput(node.getId(), result);
        return result;
    }
}
