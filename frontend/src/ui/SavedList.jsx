import React from 'react'

export default function SavedList({ items, onLoad, onDelete }) {
  return (
    <div className="saved">
      <h3>Saved Networks</h3>
      {(!items || items.length === 0) && <div className="muted">No saved networks yet.</div>}
      <div className="savedList">
        {(items || []).map((id) => (
          <div key={id} className="savedItem">
            <button className="link" onClick={() => onLoad(id)}>{id}</button>
            <button className="danger" onClick={() => onDelete(id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
