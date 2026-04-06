import React, { useState } from 'react';

export default function Settings() {
  const [useAI, setUseAI] = useState(true);
  const [useRAG, setUseRAG] = useState(true);
  const [theme, setTheme] = useState('light');

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: 'calc(100vh - 73px)', padding: '3rem 2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="text-3xl font-bold" style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>System Settings</h1>
        <p className="text-muted" style={{ marginBottom: '2rem' }}>Configure AuraQC AI Copilot and application preferences.</p>

        <div className="card" style={{ marginBottom: '1.5rem', padding: '2rem' }}>
          <h2 className="text-lg font-bold" style={{ marginBottom: '1.5rem', color: '#1E3A8A' }}>AI Integration</h2>
          
          <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-light)' }}>
            <div>
              <h3 className="font-bold text-md">Enable Multi-Agent Workflow</h3>
              <p className="text-sm text-muted">Use the LangGraph orchestrated agents for RCA instead of simulated mockups.</p>
            </div>
            <div 
              onClick={() => setUseAI(!useAI)}
              style={{ width: '48px', height: '24px', backgroundColor: useAI ? '#10B981' : '#E2E8F0', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background-color 0.2s' }}
            >
              <div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: useAI ? '26px' : '2px', transition: 'left 0.2s', boxShadow: 'var(--shadow-soft)' }}></div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-md">Include RAG (Pinecone)</h3>
              <p className="text-sm text-muted">Allow agents to query Standard Operating Procedures from vector database.</p>
            </div>
            <div 
              onClick={() => setUseRAG(!useRAG)}
              style={{ width: '48px', height: '24px', backgroundColor: useRAG ? '#10B981' : '#E2E8F0', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background-color 0.2s' }}
            >
              <div style={{ width: '20px', height: '20px', backgroundColor: 'white', borderRadius: '50%', position: 'absolute', top: '2px', left: useRAG ? '26px' : '2px', transition: 'left 0.2s', boxShadow: 'var(--shadow-soft)' }}></div>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
          <h2 className="text-lg font-bold" style={{ marginBottom: '1.5rem', color: '#1E3A8A' }}>Appearance</h2>
          
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-md">Theme</h3>
              <p className="text-sm text-muted">Select your preferred interface color mode.</p>
            </div>
            <select 
              value={theme} 
              onChange={(e) => setTheme(e.target.value)}
              style={{ padding: '0.5rem 2rem 0.5rem 1rem', borderRadius: '6px', border: '1px solid var(--border-light)', backgroundColor: '#F8FAFC', outline: 'none' }}
            >
              <option value="light">Light (Cupertino Glass)</option>
              <option value="dark">Dark (Coming Soon)</option>
              <option value="system">System Default</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  );
}
