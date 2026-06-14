// apiNode.js — API/HTTP Request node

import { useState } from 'react';
import BaseNode from './BaseNode';
import useStore from '../store';

const APINode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
    updateNodeField(id, 'url', e.target.value);
  };

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
    updateNodeField(id, 'method', e.target.value);
  };

  return (
    <BaseNode
      id={id}
      title="API Call"
      icon="🌐"
      accent="var(--node-api)"
      inputs={[
        { id: 'body', label: 'Body' },
        { id: 'headers', label: 'Headers' },
      ]}
      outputs={[{ id: 'response', label: 'Response' }]}
    >
      <div className="node-field">
        <label className="node-field-label">Method</label>
        <select className="node-field-select" value={method} onChange={handleMethodChange}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
      </div>
      <div className="node-field">
        <label className="node-field-label">URL</label>
        <input
          className="node-field-input"
          type="text"
          value={url}
          onChange={handleUrlChange}
          placeholder="https://api.example.com/data"
        />
      </div>
    </BaseNode>
  );
};

export default APINode;
