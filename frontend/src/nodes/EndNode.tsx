import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';

const EndNode = memo(({ selected }: NodeProps<any>) => {
  return (
    <div className={`node-end ${selected ? 'ring-2 ring-purple-400' : ''}`}>
      <Handle type="target" position={Position.Top} id="input" />
      <div className="node-header">
        <span role="img" aria-label="end">🏁</span>
        <span>结束</span>
      </div>
      <div className="node-body">工作流结束节点</div>
    </div>
  );
});

export default EndNode;
