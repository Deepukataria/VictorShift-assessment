export const Alert = ({isOpen, onClose, data, onMouseEnter, onMouseLeave}) => {
  if (!isOpen || !data) return null;

  return (
    <div
      className="custom-alert"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="alert-header">
        <div className="alert-title">Pipeline Analysis</div>
        <button className="alert-close" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="alert-content">
        Your pipeline has been analyzed. Here are the results:
      </div>

      <div className="alert-stats">
        <div className="stat-card">
          <div className="stat-value">{data.num_nodes}</div>
          <div className="stat-label">Nodes</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{data.num_edges}</div>
          <div className="stat-label">Edges</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">
            <span className={`dag-status ${data.is_dag}`}>
              {data.is_dag ? "✓ DAG" : "✗ Not DAG"}
            </span>
          </div>
          <div className="stat-label">Structure</div>
        </div>
      </div>

      <div style={{marginTop: 12, fontSize: 12, color: "#64748b"}}>
        {data.is_dag
          ? "✓ Valid pipeline structure (no cycles detected)"
          : "⚠️ Pipeline contains cycles which may cause infinite loops"}
      </div>
    </div>
  );
};
