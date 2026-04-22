import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { Input, Select } from 'antd';
import { useWorkflowStore } from '@/store/workflowStore';

const modelOptions = [
  { label: 'GPT-3.5-Turbo', value: 'gpt-3.5-turbo' },
  { label: 'GPT-4', value: 'gpt-4' },
  { label: 'Claude-3', value: 'claude-3' },
  { label: '通义千问', value: 'qwen' },
  { label: '文心一言', value: 'ernie' },
];

const LLMNode = memo(({ id, data, selected }: NodeProps<any>) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <div className={`node-llm ${selected ? 'ring-2 ring-green-400' : ''}`}>
      <Handle type="target" position={Position.Top} id="input" />
      <div className="node-header">
        <span role="img" aria-label="llm">🧠</span>
        <span>大模型</span>
      </div>
      <div className="node-body" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Select
          size="small"
          placeholder="选择模型"
          options={modelOptions}
          value={data?.model || 'gpt-3.5-turbo'}
          onChange={(v) => updateNodeData(id, { model: v })}
          style={{ width: '100%' }}
        />
        <Input.TextArea
          rows={3}
          placeholder="提示词，使用 {{input}} 引用输入..."
          value={data?.prompt || ''}
          onChange={(e) => updateNodeData(id, { prompt: e.target.value })}
          style={{ fontSize: 12 }}
        />
      </div>
      <Handle type="source" position={Position.Bottom} id="output" />
    </div>
  );
});

export default LLMNode;
