package com.paiagent.model;

import java.util.Map;

public class FlowNode {
    private String id;
    private String type;
    private Map<String, Object> data;
    private Position position;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Map<String, Object> getData() { return data; }
    public void setData(Map<String, Object> data) { this.data = data; }
    public Position getPosition() { return position; }
    public void setPosition(Position position) { this.position = position; }

    public static class Position {
        private double x;
        private double y;
        public double getX() { return x; }
        public void setX(double x) { this.x = x; }
        public double getY() { return y; }
        public void setY(double y) { this.y = y; }
    }
}
