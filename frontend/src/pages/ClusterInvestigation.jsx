import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CopilotDrawer from '../components/CopilotDrawer';

export default function ClusterInvestigation() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/clusters/${id}`)
      .then(res => res.json())
      .then(d => setData(d))
      .catch(console.error);
  }, [id]);

  if (!data) return <div style={{ padding: '2rem' }}>Loading investigation data...</div>;

  const { cluster, tickets } = data;

  return (
    <>
      <div className="investigation-layout">
      {/* Left Sidebar */}
      <aside className="left-sidebar">
        <div style={{ marginBottom: '2rem' }}>
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-muted text-sm font-medium" 
            style={{ marginBottom: '1.5rem' }}>
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            Back to Dashboard
          </button>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.25rem 0.75rem', backgroundColor: cluster.severity === 'Critical' ? '#FEE2E2' : '#FEF3C7', color: cluster.severity === 'Critical' ? '#991B1B' : '#B45309', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: cluster.severity === 'Critical' ? '#991B1B' : '#B45309' }}></span>
            {cluster.severity} Anomaly
          </div>
          
          <h1 className="text-2xl font-bold" style={{ marginBottom: '0.5rem' }}>{cluster.title}</h1>
          <p className="text-sm text-muted">Active Cluster Investigation • ID: {cluster.cluster_id}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
          <div style={{ backgroundColor: 'var(--background-light)', borderRadius: '6px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="flex justify-between items-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
              <span className="text-sm text-muted">First Reported</span>
              <span className="text-sm font-medium">{cluster.first_seen}</span>
            </div>
            <div className="flex justify-between items-center" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
              <span className="text-sm text-muted">Total Complaints</span>
              <span className="text-sm font-medium">{cluster.count}</span>
            </div>
            <div className="flex flex-col gap-2" style={{ paddingTop: '0.25rem' }}>
              <span className="text-sm text-muted">Affected SKUs</span>
              <div className="flex flex-wrap gap-2">
                <span style={{ padding: '0.25rem 0.5rem', backgroundColor: 'var(--surface)', border: '1px solid var(--border-light)', borderRadius: '4px', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{cluster.sku}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h3 className="text-sm font-medium" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Geographic Heatmap</h3>
            <div style={{ width: '100%', aspectRatio: '4/3', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border-light)', backgroundColor: '#F1F5F9', position: 'relative' }}>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDHGILINks0NbwXWuJb9SON41Dvz-OYUWuhIpC7BTBIqxRGlg8umyDYzVyvN_VXZ9irSEYknN2Zz9pwkGbH06g1fmPgDqxoLRp6GKBvTh6eCVCFDChzI4JbtxFjW9MKJ1mJ1asQDqbk9LydCfxJzgHTactmUqjyRHByqq1FCff4gfW-P7dCgg0jswCoqVCseggtjnBIKYqTRxwT5HNVzA75ORi902B6GzEZN1DYj9h5ikP-C1sYB0cnBnA0L1GKKfDFnHhbflDzkNq" alt="Heatmap" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, mixBlendMode: 'multiply' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)', display: 'flex', alignItems: 'flex-end', padding: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'white', fontWeight: '500', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>Northeast concentration</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <section className="investigation-main">
        {/* AI Summary Block */}
        <div className="ai-summary">
          <div className="ai-icon-bg shadow-soft">
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <div style={{ flex: 1 }}>
            <h3 className="text-lg font-bold" style={{ color: '#0369A1', marginBottom: '0.5rem' }}>AI Cluster Summary</h3>
            <p style={{ fontSize: '15px', color: '#0C4A6E', lineHeight: '1.6' }}>
              {cluster.ai_summary}
            </p>
          </div>
          <button 
            onClick={() => setIsCopilotOpen(true)}
            style={{ flexShrink: 0, backgroundColor: 'var(--primary)', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '6px', fontWeight: '500', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
          >
            <span className="material-symbols-outlined text-[18px]">psychology</span>
            Run AI Root Cause Analysis
          </button>
        </div>

        {/* Tabbed Interface */}
        <div className="tabs">
          <button className={activeTab === 'Overview' ? "active" : ""} onClick={() => setActiveTab('Overview')}>Overview</button>
          <button className={activeTab === 'Raw Data' ? "active" : ""} onClick={() => setActiveTab('Raw Data')}>Raw Data</button>
          <button className={activeTab === 'Distribution' ? "active" : ""} onClick={() => setActiveTab('Distribution')}>Distribution</button>
        </div>

        {activeTab === 'Overview' && (
          <div className="masonry-grid">
            {tickets.map(ticket => (
              <div key={ticket.ticket_id} className="masonry-item card">
                <div className="flex justify-between" style={{ marginBottom: '0.75rem' }}>
                  <span className="text-xs text-muted font-mono">{ticket.ticket_id}</span>
                  <span className="text-xs text-text" style={{ backgroundColor: 'var(--background-light)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{ticket.timestamp}</span>
                </div>
                <p className="text-sm" style={{ lineHeight: '1.6', marginBottom: '1rem' }}>"{ticket.content}"</p>
                <div className="flex gap-2">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--muted)', backgroundColor: '#F1F5F9', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                    <span className="material-symbols-outlined text-[14px]">sell</span>
                    {ticket.associated_sku}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: ticket.severity === 'High Severity' || ticket.severity === 'Critical' ? '#991B1B' : '#B45309', backgroundColor: ticket.severity === 'High Severity' || ticket.severity === 'Critical' ? '#FEE2E2' : '#FEF3C7', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                    {ticket.severity}
                  </span>
                </div>
              </div>
            ))}

            <div className="masonry-item card" style={{ padding: '0.75rem' }}>
              <div style={{ position: 'relative', borderRadius: '4px', overflow: 'hidden', aspectRatio: '1/1', marginBottom: '0.75rem', backgroundColor: 'var(--background-light)' }}>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1e6J9YkboD-WfXnfEWYezlBho3Fwo7BzjvaECzkDp5UzQyVuED8cH8S4lvv5A0T9mX1sBgwodbhr2wFOuxYTLZKCYP4phZ1Ipl8Ne8Ld876pDzx_ObHDYrJk20jl0ddRzrXSt15hSpLCvLGNp49VSdIm-BG05129E6jdOkFVhcXBLXAMvk4z0KbGXozqnBA_eZ_F57VCXQv_Sm81JOduJMeMhulrrt9QIV-6NZ0Q5dKcfc5sZIdJXis84W9qs0h-r4pVvY6RKwAAP" alt="Evidence photo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '0 0.5rem 0.25rem' }}>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted font-mono">IMG-402</span>
                  <span className="text-xs text-text">Source: Web Form</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Raw Data' && (
          <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid var(--border-light)' }}>
                <tr>
                  <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted)', fontWeight: '600' }}>Ticket ID</th>
                  <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted)', fontWeight: '600' }}>Reported At</th>
                  <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted)', fontWeight: '600' }}>Content Snippet</th>
                  <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted)', fontWeight: '600' }}>SKU</th>
                  <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--muted)', fontWeight: '600' }}>Severity</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map(ticket => (
                  <tr key={ticket.ticket_id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem', fontSize: '0.875rem', fontFamily: 'var(--font-mono)', fontWeight: '500' }}>{ticket.ticket_id}</td>
                    <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-primary)' }}>{ticket.timestamp}</td>
                    <td style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-primary)', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ticket.content}</td>
                    <td style={{ padding: '1rem' }}><span style={{ backgroundColor: '#F1F5F9', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem' }}>{ticket.associated_sku}</span></td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ fontSize: '0.75rem', color: ticket.severity === 'High Severity' || ticket.severity === 'Critical' ? '#991B1B' : '#B45309', backgroundColor: ticket.severity === 'High Severity' || ticket.severity === 'Critical' ? '#FEE2E2' : '#FEF3C7', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                        {ticket.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'Distribution' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1.5rem' }}>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem' }}>
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', background: 'conic-gradient(#E11D48 0% 70%, #F59E0B 70% 90%, #94A3B8 90% 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ width: '90px', height: '90px', backgroundColor: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                  <span className="font-bold text-lg">{cluster.count}</span>
                  <span className="text-xs text-muted">Total</span>
                </div>
              </div>
              <div className="flex gap-4" style={{ marginTop: '2rem' }}>
                <div className="flex items-center gap-2 text-sm"><span style={{ width: '10px', height: '10px', backgroundColor: '#E11D48', borderRadius: '2px' }}></span> High/Critical</div>
                <div className="flex items-center gap-2 text-sm"><span style={{ width: '10px', height: '10px', backgroundColor: '#F59E0B', borderRadius: '2px' }}></span> Medium</div>
                <div className="flex items-center gap-2 text-sm"><span style={{ width: '10px', height: '10px', backgroundColor: '#94A3B8', borderRadius: '2px' }}></span> Low</div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-bold mb-4">SKU Impact Volume</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <div className="flex justify-between text-sm mb-1"><span>{cluster.sku}</span><span className="font-bold">85%</span></div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}><div style={{ width: '85%', height: '100%', backgroundColor: '#0369A1' }}></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1"><span>{cluster.sku.replace('ORG', 'LOW')}</span><span className="font-bold">12%</span></div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}><div style={{ width: '12%', height: '100%', backgroundColor: '#0369A1' }}></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1"><span>Other Related Variants</span><span className="font-bold">3%</span></div>
                  <div style={{ width: '100%', height: '8px', backgroundColor: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}><div style={{ width: '3%', height: '100%', backgroundColor: '#0369A1' }}></div></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
    <CopilotDrawer isOpen={isCopilotOpen} onClose={() => setIsCopilotOpen(false)} clusterId={cluster.cluster_id} />
    </>
  );
}
