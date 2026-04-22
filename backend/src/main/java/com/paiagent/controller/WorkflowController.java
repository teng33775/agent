package com.paiagent.controller;

import com.paiagent.model.ExecutionRequest;
import com.paiagent.model.ExecutionResult;
import com.paiagent.service.WorkflowService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/workflow")
@CrossOrigin(origins = "*")
public class WorkflowController {

    private final WorkflowService workflowService;

    public WorkflowController(WorkflowService workflowService) {
        this.workflowService = workflowService;
    }

    @PostMapping("/execute")
    public ResponseEntity<ExecutionResult> executeWorkflow(@RequestBody ExecutionRequest request) {
        ExecutionResult result = workflowService.execute(request);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/debug")
    public ResponseEntity<ExecutionResult> debugWorkflow(@RequestBody ExecutionRequest request) {
        ExecutionResult result = workflowService.execute(request);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "UP");
        status.put("service", "paiagent-workflow");
        return ResponseEntity.ok(status);
    }
}
