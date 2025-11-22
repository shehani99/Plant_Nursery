import React from 'react'
import type { Plant } from './types';

type Props = {
  plants: Plant[]
  selectedId: number | null
  onSelect: (plant: Plant) => void
}

const PlantList: React.FC<Props> = ({ plants, selectedId, onSelect }) => {
  return (
    <ul className="list-group">
      {plants.map(p => (
        <li
          key={p.id}
          className={
            'list-group-item d-flex justify-content-between align-items-center' +
            (selectedId === p.id ? ' active' : '')
          }
          onClick={() => onSelect(p)} // no-op in UI-only (parent passes empty handler)
          style={{ cursor: 'pointer' }}
        >
          <div>
            <strong>{p.name}</strong>
            <div className="text-muted small">{p.scientific}</div>
          </div>

          <div className="text-end">
            <span className="badge bg-success me-1">{p.difficulty}</span>
            <span className="badge bg-info text-dark">{p.rarity}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default PlantList
