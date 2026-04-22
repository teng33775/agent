import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { Input } from 'antd';
import { useWorkflowStore } from '@/store/workflowStore';

const UserInputNode = memo(({ id, data, selected }: NodeProps<any>) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <div className={`node-user-input ${selected ? 'ring-2 ring-blue-400' : ''}`}>
      <Handle type="target" position={Position.Top} style={{ visibility: 'hidden' }} />
      <div className="node-header">
        <span role="img" aria-label="input">📥</span>
        <span>用户输入</span>
      </div>
      <div className="node-body">
        <Input.TextArea
          rows={2}
          placeholder="输入提示..."
          value={data?.value || ''}
          onChange={(e) => updateNodeData(id, { value: e.target.value })}
          style={{ fontSize: 12 }}
        />
      </div>
      <Handle type="source" position={Position.Bottom} id="output" />
    </div>
  );
});

export default UserInputNode;
