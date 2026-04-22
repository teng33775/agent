package com.paiagent.engine.nodes;

import com.paiagent.engine.ExecutionContext;
import com.paiagent.engine.NodeExecutor;
import com.paiagent.model.FlowNode;
import org.springframework.stereotype.Component;

@Component
public class UserInputNodeExecutor implements NodeExecutor {
    @Override
    public String getType() {
        return "userInput";
    }

    @Override
    public Object execute(FlowNode node, ExecutionContext context) {
        Object userInput = context.getVariable("userInput");
        if (userInput == null) {
            userInput = node.getData() != null ? node.getData().get("value") : "";
        }
        context.setNodeOutput(node.getId(), userInput);
        return userInput;
    }
}
