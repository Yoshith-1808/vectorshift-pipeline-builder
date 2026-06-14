// submit.js — Submit button component with API call and result modal
// Part 4: sends nodes/edges to backend and displays pipeline analysis results

import { useState } from 'react';
import useStore from './store';

const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [showModal, setShowModal] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
      setShowModal(true);
    } catch (err) {
      setError(err.message);
      setResult(null);
      setShowModal(true);
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setResult(null);
    setError(null);
  };

  return (
    <>
      <div className="submit-bar">
        <button
          className="submit-button"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? '⟳ Analyzing...' : '▶ Submit Pipeline'}
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {error ? (
              <>
                <div className="modal-header">
                  <h2>⚠️ Connection Error</h2>
                  <p>Could not reach the backend server</p>
                </div>
                <div className="modal-stats">
                  <div className="modal-stat">
                    <span className="modal-stat-label">Error</span>
                    <span className="modal-stat-value" style={{ fontSize: '13px', color: '#f43f5e' }}>
                      {error}
                    </span>
                  </div>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: 1.5 }}>
                  Make sure the backend server is running:<br />
                  <code style={{ color: 'var(--text-secondary)', background: 'rgba(15,23,42,0.5)', padding: '2px 6px', borderRadius: '4px' }}>
                    uvicorn main:app --reload
                  </code>
                </p>
              </>
            ) : (
              <>
                <div className="modal-header">
                  <h2>🎯 Pipeline Analysis</h2>
                  <p>Your pipeline has been analyzed successfully</p>
                </div>
                <div className="modal-stats">
                  <div className="modal-stat">
                    <span className="modal-stat-label">Nodes</span>
                    <span className="modal-stat-value">{result?.num_nodes}</span>
                  </div>
                  <div className="modal-stat">
                    <span className="modal-stat-label">Edges</span>
                    <span className="modal-stat-value">{result?.num_edges}</span>
                  </div>
                  <div className="modal-stat">
                    <span className="modal-stat-label">Is DAG</span>
                    <span className={`modal-stat-value ${result?.is_dag ? 'dag-true' : 'dag-false'}`}>
                      {result?.is_dag ? '✅ Yes' : '❌ No'}
                    </span>
                  </div>
                </div>
              </>
            )}
            <button className="modal-close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SubmitButton;
