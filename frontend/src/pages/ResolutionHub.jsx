import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function ResolutionHub() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [draftContent, setDraftContent] = useState('');

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/resolutions/${id || 'CL-992'}`)
      .then(res => res.json())
      .then(d => {
        setData(d);
        if (d.draft) setDraftContent(d.draft.content);
      })
      .catch(console.error);
  }, [id]);

  const toggleAction = (actionId, currentStatus) => {
    const newStatus = currentStatus ? 0 : 1;
    fetch(`http://127.0.0.1:8000/api/resolutions/action/${actionId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: newStatus })
    })
    .then(() => {
      setData(prev => ({
        ...prev,
        actions: prev.actions.map(a => a.action_id === actionId ? { ...a, completed: newStatus} : a)
      }));
    });
  };

  const handleSaveDraft = () => {
    fetch(`http://127.0.0.1:8000/api/resolutions/${id || 'CL-992'}/draft`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: draftContent })
    }).then(() => alert("Draft saved securely."));
  };

  if (!data) return <div style={{ padding: '2rem' }}>Loading resolution data...</div>;

  return (
    <div style={{ backgroundColor: '#F8FAFC', minHeight: 'calc(100vh - 73px)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem' }}>
      
      {/* Top Header Row */}
      <div style={{ width: '100%', maxWidth: '900px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted text-sm font-medium hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Back to Investigation
        </button>
        <div className="text-sm">
          <span className="text-muted">Batch ID:</span> <span className="font-mono font-bold" style={{ letterSpacing: '1px' }}>{data.batch_id}</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="card" style={{ width: '100%', maxWidth: '900px', padding: '0', overflow: 'hidden' }}>
        
        {/* Hub Header */}
        <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-light)' }}>
          <h1 className="text-3xl font-bold" style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>Resolution Hub</h1>
          <p className="text-muted">Execute corrective actions for anomaly: Foreign Object - Canned Beans.</p>
        </div>

        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          
          {/* Action Checklist */}
          <section>
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ marginBottom: '1rem', color: '#1E3A8A' }}>
              <span className="material-symbols-outlined">checklist</span>
              Action Checklist
            </h2>
            <div style={{ backgroundColor: '#F8FAFC', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '0.5rem' }}>
              {data.actions.map((action) => (
                <div key={action.action_id} className="flex items-center gap-3" style={{ padding: '0.75rem 1rem', transition: 'background-color 0.2s', borderRadius: '4px' }}>
                  <div 
                    onClick={() => toggleAction(action.action_id, action.completed)}
                    style={{ 
                      width: '20px', height: '20px', borderRadius: '4px', border: action.completed ? 'none' : '1px solid var(--border-light)', 
                      backgroundColor: action.completed ? '#10B981' : 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}
                  >
                    {action.completed ? <span className="material-symbols-outlined text-[16px]" style={{ color: 'white', fontWeight: 'bold' }}>check</span> : null}
                  </div>
                  <span style={{ fontSize: '0.875rem', color: action.completed ? 'var(--muted)' : 'var(--text-primary)', textDecoration: action.completed ? 'line-through' : 'none', cursor: 'pointer' }} onClick={() => toggleAction(action.action_id, action.completed)}>
                    {action.title}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Supplier Notice */}
          <section>
            <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
              <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: '#1E3A8A' }}>
                <span className="material-symbols-outlined">draft</span>
                Draft Supplier Notice
              </h2>
              <span className="badge accent" style={{ backgroundColor: '#E0F2FE', color: '#0369A1' }}>
                <span className="material-symbols-outlined text-[14px]" style={{ marginRight: '4px' }}>auto_awesome</span>
                AI Drafted
              </span>
            </div>
            
            <div style={{ border: '1px solid var(--border-light)', borderRadius: '8px', overflow: 'hidden' }}>
              <div className="flex gap-4" style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid var(--border-light)', padding: '0.75rem 1rem' }}>
                <span className="material-symbols-outlined text-[20px] text-muted hover:text-primary cursor-pointer">format_bold</span>
                <span className="material-symbols-outlined text-[20px] text-muted hover:text-primary cursor-pointer">format_italic</span>
                <span className="material-symbols-outlined text-[20px] text-muted hover:text-primary cursor-pointer">format_underlined</span>
                <span className="material-symbols-outlined text-[20px] text-muted hover:text-primary cursor-pointer">format_list_bulleted</span>
                <span className="material-symbols-outlined text-[20px] text-muted hover:text-primary cursor-pointer">format_list_numbered</span>
              </div>
              <textarea 
                value={draftContent}
                onChange={(e) => setDraftContent(e.target.value)}
                style={{ width: '100%', minHeight: '300px', border: 'none', padding: '1.5rem', outline: 'none', resize: 'none', fontFamily: 'var(--font-body)', fontSize: '0.875rem', lineHeight: '1.6', color: 'var(--text-primary)' }}
              />
            </div>
          </section>

          {/* Execution Log */}
          <section>
            <h2 className="flex items-center gap-2 text-lg font-bold" style={{ marginBottom: '1rem' }}>
              <span className="material-symbols-outlined text-muted">history</span>
              Execution Log
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: '0.5rem' }}>
              {data.logs.map((log, index) => (
                <div key={log.log_id} style={{ position: 'relative', paddingLeft: '1.5rem', paddingBottom: index === data.logs.length - 1 ? '0' : '1.5rem' }}>
                  <div style={{ position: 'absolute', left: '-4px', top: '4px', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: log.status === 'completed' ? '#10B981' : '#E2E8F0', zIndex: 2 }}></div>
                  {index !== data.logs.length - 1 && <div style={{ position: 'absolute', left: '-1px', top: '12px', bottom: '-4px', width: '2px', backgroundColor: '#E2E8F0', zIndex: 1 }}></div>}
                  
                  <p style={{ fontSize: '0.875rem', color: log.status === 'completed' ? 'var(--text-primary)' : 'var(--muted)', fontWeight: '500' }}>{log.message}</p>
                  {log.timestamp && <p className="text-xs text-muted" style={{ marginTop: '0.25rem' }}>{log.timestamp}</p>}
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Action Footer */}
        <div className="flex justify-between items-center" style={{ padding: '1.5rem 2rem', backgroundColor: '#F8FAFC', borderTop: '1px solid var(--border-light)' }}>
          <button onClick={handleSaveDraft} className="text-sm font-medium text-muted hover:text-primary transition-colors">Save Draft</button>
          <button onClick={() => alert("Batch locked and notice sent.")} style={{ backgroundColor: '#E11D48', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '6px', fontSize: '0.875rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 1px 2px rgba(225, 29, 72, 0.4)' }}>
            <span className="material-symbols-outlined text-[18px]">lock</span>
            Send & Lock Batch
          </button>
        </div>

      </div>
    </div>
  );
}
