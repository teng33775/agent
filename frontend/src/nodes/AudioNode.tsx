import React, { memo } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { Select, Slider } from 'antd';
import { useWorkflowStore } from '@/store/workflowStore';

const voiceOptions = [
  { label: '小燕 - 女声', value: 'xiaoyan' },
  { label: '小宇 - 男声', value: 'xiaoyu' },
  { label: '小萌 - 童声', value: 'xiaomeng' },
  { label: '超拟人 - 温柔女声', value: 'hyper-female' },
  { label: '超拟人 - 沉稳男声', value: 'hyper-male' },
];

const AudioNode = memo(({ id, data, selected }: NodeProps<any>) => {
  const updateNodeData = useWorkflowStore((s) => s.updateNodeData);

  return (
    <div className={`node-audio ${selected ? 'ring-2 ring-orange-400' : ''}`}>
      <Handle type="target" position={Position.Top} id="input" />
      <div className="node-header">
        <span role="img" aria-label="audio">🔊</span>
        <span>超拟人音频合成</span>
      </div>
      <div className="node-body" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Select
          size="small"
          placeholder="选择音色"
          options={voiceOptions}
          value={data?.voice || 'xiaoyan'}
          onChange={(v) => updateNodeData(id, { voice: v })}
          style={{ width: '100%' }}
        />
        <div style={{ fontSize: 11, color: '#888' }}>
          语速: {data?.speed || '1.0'}
        </div>
        <Slider
          min={0.5}
          max={2.0}
          step={0.1}
          value={parseFloat(data?.speed || '1.0')}
          onChange={(v) => updateNodeData(id, { speed: String(v) })}
          size="small"
        />
      </div>
      <Handle type="source" position={Position.Bottom} id="output" />
    </div>
  );
});

export default AudioNode;
