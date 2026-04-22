package com.paiagent.service;

import com.paiagent.engine.ExecutionContext;
import com.paiagent.engine.WorkflowEngine;
import com.paiagent.model.ExecutionRequest;
import com.paiagent.model.ExecutionResult;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class WorkflowService {

    private final WorkflowEngine workflowEngine;

    public WorkflowService(WorkflowEngine workflowEngine) {
        this.workflowEngine = workflowEngine;
    }

    public ExecutionResult execute(ExecutionRequest request) {
        ExecutionResult result = new ExecutionResult();
        try {
            ExecutionContext context = workflowEngine.execute(
                    request.getWorkflow(),
                    request.getUserInput()
            );

            result.setSuccess(true);
            result.setMessage("工作流执行成功");
            result.setOutputs(context.getVariables());

            Object audioBase64 = context.getVariable("audioBase64");
            if (audioBase64 != null) {
                result.setAudioBase64(audioBase64.toString());
            }

        } catch (Exception e) {
            result.setSuccess(false);
            result.setMessage("执行失败: " + e.getMessage());
        }
        return result;
    }
}
