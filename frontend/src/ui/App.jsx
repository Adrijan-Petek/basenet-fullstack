import React, { useEffect, useMemo, useRef, useState } from 'react'
import { apiGenerate, apiHealth, apiList, apiGet, apiSave, apiDelete } from '../lib/api.js'
import { circularLayout } from '../lib/layout.js'
import Controls from './Controls.jsx'
import NetworkCanvas from './NetworkCanvas.jsx'
import SavedList from './SavedList.jsx'

export default function App() {
  const [status, setStatus] = useState('Ready.')
  const [health, setHealth] = useState(null)
  const [net, setNet] = useState(null)
  const [saved, setSaved] = useState([])
  const canvasRef = useRef(null)

  useEffect(() => {
    apiHealth().then(setHealth).catch(() => setHealth({ status: 'down' }))
    refreshSaved()
  }, [])

  async function refreshSaved() {
    try {
      const data = await apiList()
      setSaved(data.ids || [])
    } catch {
      setSaved([])
    }
  }

  async function onGenerate(params) {
    setStatus('Generating…')
    try {
      const data = await apiGenerate(params)
      setNet(data)
      setStatus(`Generated ${data.nodes.length} nodes / ${data.edges.length} edges.`)
    } catch (e) {
      setStatus(`Error: ${String(e.message || e)}`)
    }
  }

  async function onSave() {
    if (!net) return
    setStatus('Saving…')
    try {
      const res = await apiSave(net)
      setStatus(`Saved: ${res.id}`)
      await refreshSaved()
    } catch (e) {
      setStatus(`Error: ${String(e.message || e)}`)
    }
  }

  async function onLoad(id) {
    setStatus('Loading…')
    try {
      const data = await apiGet(id)
      setNet(data)
      setStatus(`Loaded ${id}`)
    } catch (e) {
      setStatus(`Error: ${String(e.message || e)}`)
    }
  }

  async function onDelete(id) {
    setStatus('Deleting…')
    try {
      await apiDelete(id)
      setStatus(`Deleted ${id}`)
      await refreshSaved()
    } catch (e) {
      setStatus(`Error: ${String(e.message || e)}`)
    }
  }

  const stats = useMemo(() => {
    if (!net) return null
    const n = net.nodes.length
    const m = net.edges.length
    const possible = net.directed ? n * (n - 1) : (n * (n - 1)) / 2
    const density = possible ? m / possible : 0
    return { n, m, density }
  }, [net])

  return (
    <div className="page">
      <header className="header">
        <div>
          <div className="title">BaseNet</div>
          <div className="subtitle">Full-stack random network generator</div>
        </div>
        <div className="pill">{health?.status === 'ok' ? 'API: OK' : 'API: DOWN'}</div>
      </header>

      <div className="grid">
        <section className="panel">
          <Controls onGenerate={onGenerate} onSave={onSave} canSave={!!net} />
          <SavedList items={saved} onLoad={onLoad} onDelete={onDelete} />
          <div className="status">{status}</div>
          {stats && (
            <div className="stats">
              <div><b>Nodes</b>: {stats.n}</div>
              <div><b>Edges</b>: {stats.m}</div>
              <div><b>Density</b>: {stats.density.toFixed(3)}</div>
            </div>
          )}
        </section>

        <section className="panel canvasPanel">
          <NetworkCanvas network={net} />
        </section>
      </div>
    </div>
  )
}
