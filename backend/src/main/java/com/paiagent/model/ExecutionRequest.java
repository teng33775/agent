package com.paiagent.model;

public class ExecutionRequest {
    private WorkflowGraph workflow;
    private String userInput;

    public WorkflowGraph getWorkflow() { return workflow; }
    public void setWorkflow(WorkflowGraph workflow) { this.workflow = workflow; }
    public String getUserInput() { return userInput; }
    public void setUserInput(String userInput) { this.userInput = userInput; }
}
