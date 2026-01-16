import React, { useState } from 'react'

export default function Controls({ onGenerate, onSave, canSave }) {
  const [nodes, setNodes] = useState(30)
  const [p, setP] = useState(0.12)
  const [directed, setDirected] = useState(false)
  const [weighted, setWeighted] = useState(false)
  const [seed, setSeed] = useState('7')

  return (
    <div className="controls">
      <h3>Generate</h3>

      <label className="row">
        <span>Nodes</span>
        <input type="number" min="1" max="800" value={nodes} onChange={(e) => setNodes(Number(e.target.value))} />
      </label>

      <label className="row">
        <span>Edge p</span>
        <input type="number" min="0" max="1" step="0.01" value={p} onChange={(e) => setP(Number(e.target.value))} />
      </label>

      <label className="row checkbox">
        <input type="checkbox" checked={directed} onChange={(e) => setDirected(e.target.checked)} />
        <span>Directed</span>
      </label>

      <label className="row checkbox">
        <input type="checkbox" checked={weighted} onChange={(e) => setWeighted(e.target.checked)} />
        <span>Weighted</span>
      </label>

      <label className="row">
        <span>Seed</span>
        <input value={seed} onChange={(e) => setSeed(e.target.value)} placeholder="optional" />
      </label>

      <div className="btnRow">
        <button onClick={() => onGenerate({ nodes, p, directed, weighted, seed: seed ? Number(seed) : null })}>
          Generate
        </button>
        <button disabled={!canSave} className="secondary" onClick={onSave}>
          Save
        </button>
      </div>
    </div>
  )
}
