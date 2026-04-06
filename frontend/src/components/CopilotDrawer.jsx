import React, { useState } from 'react';

export default function CopilotDrawer({ isOpen, onClose, clusterId }) {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'I am your AI Root Cause Analysis Copilot. How can I assist with this investigation? (E.g., "trace batch" or "show raw tickets")' }
  ]);
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    // Add user message
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    
    try {
        const res = await fetch('http://127.0.0.1:8000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: input, cluster_id: clusterId })
        });
        const data = await res.json();
        setMessages([...newMessages, { role: 'ai', content: data.reply }]);
    } catch(err) {
        setMessages([...newMessages, { role: 'ai', content: 'There was a network error reaching the Copilot API.' }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className={`copilot-drawer ${isOpen ? 'open' : ''}`}>
      <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="material-symbols-outlined text-primary">psychology</span>
          <h3 className="font-bold text-lg">AI RCA Copilot</h3>
        </div>
        <button onClick={onClose} className="text-muted hover:text-text-primary">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
        {messages.map((msg, index) => (
          <div key={index} className={`chat-bubble ${msg.role}`}>
            {msg.role === 'ai' ? (
                <div dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
            ) : (
                msg.content
            )}
          </div>
        ))}
        {isLoading && (
            <div className="chat-bubble ai opacity-70">
               <span style={{ fontStyle: 'italic', color: 'var(--muted)' }}>Analyzing contextual vectors...</span>
            </div>
        )}
      </div>

      <div style={{ padding: '1.25rem', borderTop: '1px solid var(--border-light)' }}>
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="Ask about this cluster..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            style={{ 
              flex: 1, 
              padding: '0.75rem 1rem', 
              borderRadius: '6px', 
              border: '1px solid var(--border-light)',
              outline: 'none',
              fontSize: '0.875rem',
              backgroundColor: isLoading ? '#f8fafc' : 'white'
            }} 
          />
          <button type="submit" disabled={isLoading} style={{ 
            backgroundColor: isLoading ? '#94a3b8' : 'var(--primary)', 
            color: 'white', 
            padding: '0.75rem', 
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}>
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
