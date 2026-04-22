package com.paiagent.engine;

import com.paiagent.model.FlowNode;

public interface NodeExecutor {
    String getType();
    Object execute(FlowNode node, ExecutionContext context);
}
