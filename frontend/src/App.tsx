import React from 'react';
import NodePalette from '@/components/NodePalette';
import FlowCanvas from '@/components/FlowCanvas';
import DebugDrawer from '@/components/DebugDrawer';

const App: React.FC = () => {
  return (
    <div className="app-container">
      <NodePalette />
      <FlowCanvas />
      <DebugDrawer />
    </div>
  );
};

export default App;
