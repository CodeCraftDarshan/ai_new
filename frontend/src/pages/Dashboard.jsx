import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalIntake: 0, activeClusters: 0, suppliersAtRisk: 0 });
  const [clusters, setClusters] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dashboard/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(console.error);

    fetch('http://127.0.0.1:8000/api/clusters')
      .then(res => res.json())
      .then(data => setClusters(data))
      .catch(console.error);
  }, []);

  return (
    <main className="main-content">
      <section>
        <h1 className="text-2xl font-bold" style={{ marginBottom: '1.5rem' }}>Overview</h1>
        <div className="metrics-grid">
          <div className="card">
            <div className="flex items-center gap-2 text-muted">
              <span className="material-symbols-outlined text-sm">inbox</span>
              <h3 className="text-sm font-medium">Total Intake (24h)</h3>
            </div>
            <p className="metric-value">{stats.totalIntake.toLocaleString()}</p>
            <div className="flex items-center gap-2 text-sm mt-2">
              <span className="material-symbols-outlined text-danger text-[16px]">trending_up</span>
              <span className="text-danger font-medium">+12%</span>
              <span className="text-muted">vs yesterday</span>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center gap-2 text-muted">
              <span className="material-symbols-outlined text-sm">hub</span>
              <h3 className="text-sm font-medium">Active Clusters</h3>
            </div>
            <p className="metric-value">{stats.activeClusters}</p>
            <div className="flex items-center gap-2 text-sm mt-2">
              <span className="material-symbols-outlined text-warning text-[16px]">warning</span>
              <span className="text-warning font-medium">2 Critical</span>
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center gap-2 text-muted">
              <span className="material-symbols-outlined text-sm">precision_manufacturing</span>
              <h3 className="text-sm font-medium">Suppliers at Risk</h3>
            </div>
            <p className="metric-value">{stats.suppliersAtRisk}</p>
            <div className="flex items-center gap-2 text-sm mt-2 text-muted">
              <span>Pending RCA</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cluster-row">
        <div className="cluster-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '0.5rem' }}>
            <h2 className="text-xl font-bold">Active Anomaly Clusters</h2>
            <button className="text-primary text-sm font-medium flex items-center gap-2">
              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          
          {clusters.map((cluster) => {
            let badgeClass = "badge low";
            if (cluster.severity === "Critical") badgeClass = "badge critical";
            if (cluster.severity === "Medium") badgeClass = "badge medium";

            return (
              <div key={cluster.cluster_id} className="cluster-card" onClick={() => navigate(`/investigation/${cluster.cluster_id}`)} style={cluster.severity === "Low" ? { opacity: 0.8 } : {}}>
                <div className="flex justify-between" style={{ marginBottom: '0.75rem' }}>
                  <div className="flex items-center gap-4">
                    <span className={badgeClass}>{cluster.severity}</span>
                    <span className="text-sm text-muted font-label">ID: {cluster.cluster_id}</span>
                  </div>
                  <span className="text-sm text-muted">{cluster.last_seen}</span>
                </div>
                <h3>{cluster.title}</h3>
                <p className="text-sm text-muted" style={{ lineHeight: '1.5' }}>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{cluster.count} complaints</span> citing {cluster.defect_family.toLowerCase()}.
                  <span className="badge accent" style={{ marginLeft: '0.5rem' }}>
                    <span className="material-symbols-outlined text-xs" style={{ marginRight: '0.25rem' }}>auto_awesome</span> 
                    AI Summary: {cluster.ai_summary}
                  </span>
                </p>
              </div>
            );
          })}
        </div>

        {/* ... Intake Stream (kept static for now) */}
        <div className="side-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '0.5rem' }}>
            <h2 className="text-xl font-bold flex items-center gap-2">
              Live Intake Stream
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent)' }}></span>
            </h2>
          </div>
          
          <div className="stream-box">
            <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-light)', backgroundColor: '#F8FAFC', display: 'flex', gap: '0.5rem' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <span className="material-symbols-outlined text-muted" style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', fontSize: '18px' }}>search</span>
                <input type="text" placeholder="Filter complaints..." style={{ width: '100%', padding: '0.375rem 0.75rem 0.375rem 2.25rem', fontSize: '0.875rem', border: '1px solid var(--border-light)', borderRadius: '4px', outline: 'none', boxSizing: 'border-box' }} />
              </div>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div className="stream-item danger">
                <div className="flex justify-between" style={{ marginBottom: '0.25rem' }}>
                  <span className="text-xs text-muted font-label">TKT-8492</span>
                  <span className="text-xs text-muted">Just now</span>
                </div>
                <p className="text-sm" style={{ marginBottom: '0.5rem' }}>"Found a sharp piece of metal in my can of beans! Completely unacceptable..."</p>
                <div className="flex gap-2">
                  <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--danger-bg)', color: 'var(--danger-text)' }}>Negative</span>
                  <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px', backgroundColor: '#F1F5F9', color: '#475569' }}>Canned Goods</span>
                </div>
              </div>
              
            </div>
            <div style={{ padding: '0.5rem', borderTop: '1px solid var(--border-light)', textAlign: 'center' }}>
              <span className="text-xs text-muted">Auto-refreshing...</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
