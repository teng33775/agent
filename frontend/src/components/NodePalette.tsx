import React from 'react';

const nodeTypes = [
  {
    category: '基础节点',
    items: [
      { type: 'userInput', label: '用户输入', icon: '📥', iconClass: 'input' },
      { type: 'end', label: '结束', icon: '🏁', iconClass: 'end' },
    ],
  },
  {
    category: 'AI 节点',
    items: [
      { type: 'llm', label: '大模型', icon: '🧠', iconClass: 'llm' },
    ],
  },
  {
    category: '工具节点',
    items: [
      { type: 'audio', label: '超拟人音频合成', icon: '🔊', iconClass: 'audio' },
    ],
  },
];

const NodePalette: React.FC = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="node-palette">
      <div className="palette-title">节点库</div>
      {nodeTypes.map((section) => (
        <div key={section.category} className="palette-section">
          <div className="palette-section-title">{section.category}</div>
          {section.items.map((item) => (
            <div
              key={item.type}
              className="palette-item"
              draggable
              onDragStart={(e) => onDragStart(e, item.type)}
            >
              <div className={`palette-item-icon ${item.iconClass}`}>{item.icon}</div>
              <span className="palette-item-label">{item.label}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default NodePalette;
