-- Create complaint_clusters table
CREATE TABLE IF NOT EXISTS public.complaint_clusters (
    id SERIAL PRIMARY KEY,
    cluster_id VARCHAR UNIQUE NOT NULL,
    title VARCHAR,
    count INTEGER,
    first_seen VARCHAR,
    last_seen VARCHAR,
    confidence FLOAT,
    severity VARCHAR,
    sku VARCHAR,
    defect_family VARCHAR,
    ai_summary VARCHAR
);

-- Create investigation_tickets table
CREATE TABLE IF NOT EXISTS public.investigation_tickets (
    id SERIAL PRIMARY KEY,
    ticket_id VARCHAR UNIQUE NOT NULL,
    cluster_id VARCHAR,
    timestamp VARCHAR,
    content TEXT,
    severity VARCHAR,
    associated_sku VARCHAR
);

-- Insert Demo Clusters
INSERT INTO public.complaint_clusters (cluster_id, title, count, first_seen, last_seen, confidence, severity, sku, defect_family, ai_summary)
VALUES 
('CL-992', 'Foreign Object - Canned Beans', 142, 'Oct 24, 2023', '2h ago', 0.92, 'Critical', 'CB-15-ORG', 'Foreign Object', 'High confidence anomaly localized to Batch 402.'),
('CL-984', 'Sour Taste - 1% Milk', 84, 'Oct 25, 2023', '5h ago', 0.89, 'Medium', 'Dairy', 'Taste', '90% localized to Northeast distribution.'),
('CL-971', 'Packaging Defect - Cereal Box', 12, 'Oct 22, 2023', '1d ago', 0.60, 'Low', 'Packaging', 'Damage', 'Likely transit damage, monitoring.')
ON CONFLICT (cluster_id) DO NOTHING;

-- Insert Demo Tickets
INSERT INTO public.investigation_tickets (ticket_id, cluster_id, timestamp, content, severity, associated_sku)
VALUES
('TKT-8921', 'CL-992', 'Oct 26, 10:42 AM', 'Found a sharp piece of metal while eating my beans. Luckily I didn''t swallow it. Completely unacceptable.', 'High Severity', 'CB-15-ORG'),
('TKT-8894', 'CL-992', 'Oct 25, 03:15 PM', 'There was something hard in the can, almost broke a tooth. Need someone to call me back immediately.', 'Medium', 'CB-15-LOW'),
('TKT-8850', 'CL-992', 'Oct 24, 08:20 AM', 'Opened the can and noticed a strange metallic smell, poured it out and saw what looked like a machine screw at the bottom.', 'High Severity', 'CB-15-ORG')
ON CONFLICT (ticket_id) DO NOTHING;
