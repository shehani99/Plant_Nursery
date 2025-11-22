import React from 'react'
import type { Plant } from './types';

type Props = { plant: Plant }

const lightIcon = (level: string) => {
  if (level === 'Low') return '🌙'
  if (level === 'Medium') return '🌤️'
  return '☀️'
}
const waterIcon = (level: string) => {
  if (level === 'Low') return '💧'
  if (level === 'Moderate') return '💧💧'
  return '💧💧💧'
}

const PlantCard: React.FC<Props> = ({ plant }) => {
  return (
    <div className="card">
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <div>
            <h3 className="card-title">{plant.name} <small className="text-muted">({plant.scientific})</small></h3>
            <p className="card-text">{plant.description}</p>
            <div className="mb-2">
              <span className="badge bg-secondary me-2">{plant.difficulty}</span>
              <span className="badge bg-warning text-dark me-2">{plant.rarity}</span>
            </div>
            <div className="row gx-2">
              <div className="col-auto">
                <small className="text-muted">Light</small>
                <div>{lightIcon(plant.light)} {plant.light}</div>
              </div>
              <div className="col-auto">
                <small className="text-muted">Water</small>
                <div>{waterIcon(plant.water)} {plant.water}</div>
              </div>
            </div>
          </div>

          <div className="d-flex flex-column align-items-end">
            <button className="btn btn-outline-primary mb-2" disabled>View</button>
            <button className="btn btn-outline-danger" disabled>Buy (UI-only)</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlantCard
