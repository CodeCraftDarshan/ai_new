import React from 'react';
import { NavLink } from 'react-router-dom';

export default function TopNavBar() {
  return (
    <header className="top-nav">
      <div className="flex items-center gap-4">
        <div className="text-primary" style={{ width: '24px', height: '24px' }}>
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z" fill="currentColor"></path>
          </svg>
        </div>
        <h2>Clean Workspace</h2>
      </div>
      <div className="nav-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Dashboard</NavLink>
        <NavLink to="/investigation/CL-992" className={({ isActive }) => isActive ? "active" : ""}>Investigations</NavLink>
        <NavLink to="/traceability/QC-7742-X" className={({ isActive }) => isActive ? "active" : ""}>Traceability</NavLink>
        <NavLink to="/resolution/CL-992" className={({ isActive }) => isActive ? "active" : ""}>Resolutions</NavLink>
        <NavLink to="/settings" className={({ isActive }) => isActive ? "active" : ""}>Settings</NavLink>
        
        <div className="flex items-center gap-4">
          <button className="text-muted"><span className="material-symbols-outlined">notifications</span></button>
          <div style={{
            width: '32px', height: '32px', borderRadius: '50%', border: '1px solid var(--border-light)',
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCw1ZdgmPvyY_OncVUbI0W2vM06S7TWz7lqvhGmU_Z5z_RdlMUe-ihzm1TKjERbaQRTVYCckDIa74YB7-G9ekGn6VA-W2jDePtcAa6wPCC8vzv5QhhHxHpYZwtc8hjrlQi16Ht2nRg1i-uC2l1WuP-HmtfgZJLU9B1IuyIN0vu8CwRE4e1hdoEoDZZcnhdB_u4k3gijLp5hSA21dXlm7aaolNwXZiuzQfgO8Y9oxgztjUHzWXzb-kfcjXHYbPKsWT68wlJXo6NPYgtZ")',
            backgroundSize: 'cover'
          }}></div>
        </div>
      </div>
    </header>
  );
}
