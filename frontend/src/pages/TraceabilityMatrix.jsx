import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const NodeCard = ({ node, top, left }) => {
  const isSource = node.status === 'SOURCE';
  const isImplicated = node.status === 'IMPLICATED';
  const isNormal = node.status === 'NORMAL';

  let borderColor = 'var(--border-light)';
  let bgColor = 'white';
  let badgeColor = '#10B981'; // green for normal

  if (isSource || isImplicated) {
    borderColor = '#FDA4AF'; // light red
    bgColor = isSource ? '#FFF1F2' : 'white';
    badgeColor = '#E11D48'; // red
  }

  return (
    <div 
      className="card node-card cursor-pointer" 
      onClick={() => alert(`Selected Node: ${node.name}\nBatch ID: ${node.batch_id || node.lot}\nStatus: ${node.status}`)}
      style={{ 
        position: 'absolute', top, left, width: '280px', 
        borderColor, backgroundColor: bgColor,
        padding: '1.25rem', zIndex: 10,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        boxShadow: isSource ? '0 10px 25px -5px rgba(225, 29, 72, 0.1), 0 8px 10px -6px rgba(225, 29, 72, 0.1)' : 'var(--shadow-soft)'
      }}
      onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
      onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = isSource ? '0 10px 25px -5px rgba(225, 29, 72, 0.1), 0 8px 10px -6px rgba(225, 29, 72, 0.1)' : 'var(--shadow-soft)'; }}
    >
      <div className="flex justify-between items-start" style={{ marginBottom: '0.75rem' }}>
        <div style={{ 
          width: '40px', height: '40px', borderRadius: '8px', 
          backgroundColor: isSource || isImplicated ? '#FFE4E6' : '#F1F5F9',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <span className="material-symbols-outlined text-[20px]" style={{ color: isSource || isImplicated ? '#E11D48' : '#475569' }}>
            {node.type === 'supplier' ? 'inventory_2' : 'precision_manufacturing'}
          </span>
        </div>
        <span className="text-xs font-mono font-bold" style={{ color: '#94A3B8' }}>{node.lot}</span>
      </div>
      
      <h3 className="text-lg font-bold" style={{ marginBottom: '0.25rem' }}>{node.name}</h3>
      <p className="text-sm text-muted" style={{ marginBottom: '1rem' }}>Batch: {node.batch_id || node.lot}</p>
      
      <div className="flex items-center gap-2">
        {node.details.includes('RECALL') ? (
          <div className="flex gap-2">
            <span style={{ fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px', backgroundColor: '#FEE2E2', color: '#991B1B' }}>RECALL REQ</span>
            <span style={{ fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px', backgroundColor: '#FEF3C7', color: '#B45309' }}>12 UNITS</span>
          </div>
        ) : (
          <>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: badgeColor }}></span>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', color: isSource ? '#E11D48' : 'var(--text-primary)' }}>{node.details}</span>
          </>
        )}
      </div>

      {isNormal && node.type === 'processing' && (
        <div style={{ marginTop: '1rem', width: '100%', height: '4px', display: 'flex', borderRadius: '2px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '40%', backgroundColor: '#0369A1' }}></div>
          <div style={{ height: '100%', width: '10%', backgroundColor: 'transparent' }}></div>
          <div style={{ height: '100%', width: '30%', backgroundColor: '#0369A1' }}></div>
        </div>
      )}
    </div>
  );
};

export default function TraceabilityMatrix() {
  const { batchId } = useParams();
  const [nodes, setNodes] = useState([]);
  const [activeTab, setActiveTab] = useState('Suggestions');

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/traceability/${batchId || 'QC-7742-X'}`)
      .then(res => res.json())
      .then(d => setNodes(d.nodes || []))
      .catch(console.error);
  }, [batchId]);

  return (
    <div style={{ backgroundColor: '#F8FAFC', position: 'absolute', top: '73px', bottom: '0', left: '0', right: '0', overflow: 'hidden' }}>
      
      {/* Header overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, padding: '2rem 3rem', zIndex: 20 }}>
        <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)', marginBottom: '0.25rem', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px', textShadow: '0 2px 10px white' }}>Traceability Matrix</h1>
        <p className="text-sm font-medium" style={{ textShadow: '0 1px 5px white' }}>
          <span className="text-muted">Batch:</span> <strong style={{ color: '#0369A1' }}>{batchId}</strong> 
          <span className="text-muted mx-2">•</span> 
          <span className="text-xs font-bold uppercase text-danger">Status: Critical Deviation Detected</span>
        </p>
      </div>

      {/* Node Graph Layout */}
      <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'auto', backgroundImage: 'radial-gradient(#CBD5E1 1.5px, transparent 1.5px)', backgroundSize: '40px 40px', paddingBottom: '150px' }}>
        
        {/* SVG Connectors */}
        <svg style={{ position: 'absolute', inset: 0, width: '2000px', height: '2000px', pointerEvents: 'none', zIndex: 1 }}>
          {/* Alpha to Core Module */}
          <line x1="380" y1="210" x2="520" y2="300" stroke="#94A3B8" strokeWidth="2" />
          {/* Catalyst to Core Module */}
          <line x1="380" y1="560" x2="520" y2="320" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4" />
          {/* Catalyst to Thermal Housing */}
          <line x1="380" y1="580" x2="520" y2="600" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4" />
        </svg>

        {nodes.map(node => {
          let top = '0';
          let left = '0';
          if (node.name === 'Alpha Composite') { top = '150px'; left = '100px'; }
          if (node.name === 'Catalyst-Z') { top = '500px'; left = '100px'; }
          if (node.name === 'Core Module 01') { top = '270px'; left = '520px'; }
          if (node.name === 'Thermal Housing') { top = '550px'; left = '520px'; }

          if(top === '0' && left === '0') return null;

          return <NodeCard key={node.node_id} node={node} top={top} left={left} />;
        })}

        {/* Legend */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '3rem', display: 'flex', gap: '1.5rem', backgroundColor: 'white', padding: '1rem 1.5rem', borderRadius: '8px', boxShadow: 'var(--shadow-soft)', zIndex: 20, fontSize: '0.75rem', fontWeight: 'bold' }}>
          <div className="flex items-center gap-2 uppercase tracking-wide"><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }}></span> Normal</div>
          <div className="flex items-center gap-2 uppercase tracking-wide"><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F59E0B' }}></span> Suspect</div>
          <div className="flex items-center gap-2 uppercase tracking-wide"><span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#E11D48' }}></span> Implicated</div>
        </div>

      </div>

      {/* QC Copilot Slide-over */}
      <div style={{ 
        position: 'absolute', right: '2rem', top: '2rem', bottom: '2rem', width: '420px', 
        backgroundColor: 'var(--surface)', borderRadius: '16px', border: '1px solid var(--border-light)', 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', 
        zIndex: 50, display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <span className="material-symbols-outlined text-[20px]" style={{ color: '#38BDF8' }}>smart_toy</span>
          </div>
          <div>
            <h3 className="text-sm font-bold" style={{ color: '#0F172A' }}>QC Copilot</h3>
            <p className="text-xs text-muted">AI-Assisted Quality Analysis</p>
          </div>
        </div>
        
        {/* Scrollable Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
            <span onClick={() => setActiveTab('Suggestions')} className={`text-sm cursor-pointer ${activeTab==='Suggestions' ? 'font-bold text-primary border-b-2 border-primary' : 'font-medium text-muted'}`} style={{ paddingBottom: '0.5rem', marginBottom: '-0.5rem' }}>Suggestions</span>
            <span onClick={() => setActiveTab('Live Feed')} className={`text-sm cursor-pointer ${activeTab==='Live Feed' ? 'font-bold text-primary border-b-2 border-primary' : 'font-medium text-muted'}`} style={{ paddingBottom: '0.5rem', marginBottom: '-0.5rem' }}>Live Feed</span>
            <span onClick={() => setActiveTab('History')} className={`text-sm cursor-pointer ${activeTab==='History' ? 'font-bold text-primary border-b-2 border-primary' : 'font-medium text-muted'}`} style={{ paddingBottom: '0.5rem', marginBottom: '-0.5rem' }}>History</span>
          </div>

          {activeTab === 'Suggestions' && (
            <div style={{ backgroundColor: '#F1F5F9', border: '1px solid var(--border-light)', borderRadius: '12px', padding: '1.25rem' }}>
              <h4 className="text-sm font-bold mb-2">Impact Analysis</h4>
              <p className="text-sm text-text" style={{ lineHeight: '1.6' }}>
                Batch C-5510-A shows a 14% deviation in purity. <strong className="text-danger">1,240 downstream units</strong> may be affected. Suggest immediate quarantine of Zone B.
              </p>
              <button 
                onClick={() => alert('Quarantine Execution Initiated.')}
                style={{ marginTop: '1rem', width: '100%', backgroundColor: '#0F172A', color: 'white', padding: '0.75rem', borderRadius: '6px', fontWeight: '600', fontSize: '0.875rem' }}
              >
                Execute Quarantine
              </button>
            </div>
          )}

          {activeTab === 'Live Feed' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[18px] text-muted" style={{ marginTop: '2px' }}>sensors</span>
                <div>
                  <p className="text-sm font-bold">Line 4 Temp Check</p>
                  <p className="text-xs text-muted">93.4°C (Normal) - Just now</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[18px]" style={{ marginTop: '2px', color: '#E11D48' }}>warning</span>
                <div>
                  <p className="text-sm font-bold text-danger">Purity Deviation Detected</p>
                  <p className="text-xs text-muted">Batch C-5510-A - 2m ago</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[18px] text-muted" style={{ marginTop: '2px' }}>barcode_scanner</span>
                <div>
                  <p className="text-sm font-bold">Intake Logged</p>
                  <p className="text-xs text-muted">RM-102 Processed - 45m ago</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'History' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
                <p className="text-xs font-bold text-muted mb-1">Yesterday, 14:30</p>
                <p className="text-sm font-medium">Routine calibration performed on Catalyst Injector.</p>
              </div>
              <div style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
                <p className="text-xs font-bold text-muted mb-1">Oct 22, 09:15</p>
                <p className="text-sm font-medium">Supplier AgriCorp Ltd updated RM-102 SDS documentation.</p>
              </div>
              <div style={{ padding: '1rem', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
                <p className="text-xs font-bold text-muted mb-1">Oct 21, 11:00</p>
                <p className="text-sm font-medium">Batch QC-7741-X passed final inspection.</p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
