import React from 'react';
import { Drawer, Input, Button, Spin, Alert, Tag } from 'antd';
import { PlayCircleOutlined, CloseOutlined, SoundOutlined } from '@ant-design/icons';
import { useWorkflowStore } from '@/store/workflowStore';
import axios from 'axios';

const DebugDrawer: React.FC = () => {
  const {
    debugOpen,
    debugInput,
    executionResult,
    executing,
    setDebugOpen,
    setDebugInput,
    setExecutionResult,
    setExecuting,
    getWorkflow,
  } = useWorkflowStore();

  const handleRun = async () => {
    setExecuting(true);
    setExecutionResult(null);
    try {
      const workflow = getWorkflow();
      const res = await axios.post('/api/workflow/debug', {
        workflow,
        userInput: debugInput,
      });
      setExecutionResult(res.data);
    } catch (err: any) {
      setExecutionResult({
        success: false,
        message: err?.response?.data?.message || err.message || '请求失败',
      });
    } finally {
      setExecuting(false);
    }
  };

  const hasAudio = executionResult?.audioBase64 || executionResult?.audioUrl;

  return (
    <Drawer
      title="调试面板"
      placement="right"
      width={480}
      open={debugOpen}
      onClose={() => setDebugOpen(false)}
      extra={<Button icon={<CloseOutlined />} onClick={() => setDebugOpen(false)} />}
    >
      <div className="debug-drawer-content">
        <div style={{ marginBottom: 12 }}>
          <Tag color="blue">测试输入</Tag>
        </div>
        <Input.TextArea
          rows={4}
          placeholder="请输入测试内容，例如：请介绍一下超拟人音频合成技术..."
          value={debugInput}
          onChange={(e) => setDebugInput(e.target.value)}
          style={{ marginBottom: 12 }}
        />
        <Button
          type="primary"
          icon={<PlayCircleOutlined />}
          onClick={handleRun}
          loading={executing}
          disabled={!debugInput.trim()}
          block
          size="large"
        >
          运行工作流
        </Button>

        {executing && (
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <Spin size="large" tip="正在执行工作流..." />
          </div>
        )}

        {executionResult && !executing && (
          <div className={`debug-result ${!executionResult.success ? 'debug-result-error' : ''}`}>
            <Alert
              type={executionResult.success ? 'success' : 'error'}
              message={executionResult.success ? '执行成功' : '执行失败'}
              description={executionResult.message}
              showIcon
            />
            {executionResult.outputs && (
              <div style={{ marginTop: 12 }}>
                <Tag color="green">输出变量</Tag>
                <pre
                  style={{
                    marginTop: 8,
                    padding: 12,
                    background: '#fff',
                    borderRadius: 4,
                    fontSize: 12,
                    overflow: 'auto',
                    maxHeight: 200,
                  }}
                >
                  {JSON.stringify(executionResult.outputs, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}

        {hasAudio && executionResult?.success && (
          <div className="audio-player-section">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <SoundOutlined />
              <span style={{ fontWeight: 600 }}>AI 播客音频</span>
            </div>
            {executionResult.audioUrl ? (
              <audio controls src={executionResult.audioUrl} style={{ width: '100%' }} />
            ) : (
              <div style={{ textAlign: 'center', padding: '12px 0' }}>
                <Tag color="orange">模拟音频数据</Tag>
                <p style={{ fontSize: 12, color: '#666', marginTop: 8 }}>
                  当前为演示模式，实际集成 TTS 服务后将播放真实音频。
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </Drawer>
  );
};

export default DebugDrawer;
