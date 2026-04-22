package com.paiagent.engine.nodes;

import com.paiagent.engine.ExecutionContext;
import com.paiagent.engine.NodeExecutor;
import com.paiagent.model.FlowNode;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;

@Component
public class LLMNodeExecutor implements NodeExecutor {

    private final WebClient webClient = WebClient.builder().build();

    @Override
    public String getType() {
        return "llm";
    }

    @Override
    public Object execute(FlowNode node, ExecutionContext context) {
        Map<String, Object> data = node.getData();
        String prompt = data != null && data.get("prompt") != null ? (String) data.get("prompt") : "";
        String model = data != null && data.get("model") != null ? (String) data.get("model") : "gpt-3.5-turbo";

        // Replace placeholder with actual input
        Object userInput = context.getVariable("userInput");
        if (userInput != null) {
            prompt = prompt.replace("{{input}}", userInput.toString());
        }

        // Simulate LLM call - in production, integrate with real LLM API
        String simulatedResponse = simulateLLMResponse(prompt, model);

        context.setNodeOutput(node.getId(), simulatedResponse);
        return simulatedResponse;
    }

    private String simulateLLMResponse(String prompt, String model) {
        // Simulation mode for demo purposes
        if (prompt == null || prompt.isEmpty()) {
            return "这是一个模拟的大模型响应。请在节点配置中设置提示词。";
        }
        return "【" + model + " 响应】基于您的输入：" + prompt.substring(0, Math.min(prompt.length(), 50))
                + (prompt.length() > 50 ? "..." : "")
                + "，我为您生成了一段适合播客的文本内容。超拟人音频合成技术正在飞速发展，能够模拟真人的语气、停顿和情感，让AI播客听起来更加自然生动。";
    }
}
