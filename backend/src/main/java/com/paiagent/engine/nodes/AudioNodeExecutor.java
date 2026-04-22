package com.paiagent.engine.nodes;

import com.paiagent.engine.ExecutionContext;
import com.paiagent.engine.NodeExecutor;
import com.paiagent.model.FlowNode;
import org.springframework.core.io.buffer.DataBuffer;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Map;

@Component
public class AudioNodeExecutor implements NodeExecutor {

    private final WebClient webClient = WebClient.builder().build();

    @Override
    public String getType() {
        return "audio";
    }

    @Override
    public Object execute(FlowNode node, ExecutionContext context) {
        Map<String, Object> data = node.getData();
        String voice = data != null && data.get("voice") != null ? (String) data.get("voice") : "xiaoyan";
        String speed = data != null && data.get("speed") != null ? (String) data.get("speed") : "1.0";

        // Get text from previous node output or context
        String text = findInputText(node, context);
        if (text == null || text.isEmpty()) {
            text = "欢迎使用超拟人音频合成服务。";
        }

        // Simulate audio synthesis - generate a mock base64 audio
        // In production, integrate with real TTS service like Azure TTS, Alibaba, Baidu, etc.
        String simulatedAudioBase64 = simulateAudioSynthesis(text, voice, speed);

        context.setNodeOutput(node.getId(), simulatedAudioBase64);
        context.setVariable("audioBase64", simulatedAudioBase64);
        return simulatedAudioBase64;
    }

    private String findInputText(FlowNode node, ExecutionContext context) {
        // Try to get text from connected nodes - simplified logic
        Object previousOutput = context.getVariable("llmOutput");
        if (previousOutput != null) {
            return previousOutput.toString();
        }
        previousOutput = context.getVariable("userInput");
        if (previousOutput != null) {
            return previousOutput.toString();
        }
        return null;
    }

    private String simulateAudioSynthesis(String text, String voice, String speed) {
        // In a real implementation, this would call a TTS API
        // For demo, we create a placeholder that the frontend can handle
        // Real TTS integration would be:
        // - Azure Speech Services
        // - Alibaba Cloud TTS
        // - Baidu TTS
        // - iFlytek TTS
        // - Minimax / other hyper-realistic TTS providers

        String meta = "AUDIO_META|voice=" + voice + "|speed=" + speed + "|text_len=" + text.length();
        return Base64.getEncoder().encodeToString(meta.getBytes(StandardCharsets.UTF_8));
    }
}
